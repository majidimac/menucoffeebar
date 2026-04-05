
import asyncio
from playwright.async_api import async_playwright
import os

async def run_verification():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        context = await browser.new_context()
        page = await context.new_page()

        url = "http://localhost:3000"
        print(f"Connecting to {url}...")

        try:
            await page.goto(url)
            await page.wait_for_selector('text=منو کافه')
            print("Successfully loaded customer menu.")

            # 1. Add items to cart
            # Click on 'اسپرسو دوبل' (should be the first item)
            await page.click('text=اسپرسو دوبل')
            print("Added Espresso Double to cart.")

            # Click on the cart button
            await page.click('button:has(svg path[d*="M15.75 10.5V6"])')
            print("Opened cart sidebar.")

            # Check if item is in cart
            await page.wait_for_selector('text=لیست سفارشات')
            await page.wait_for_selector('text=اسپرسو دوبل')
            print("Verified item in cart.")

            # 2. Submit Order
            await page.click('text=تأیید و ثبت سفارش نهایی')
            print("Submitted order.")

            # Check for success toast
            await page.wait_for_selector('text=سفارش شما با موفقیت ثبت شد!')
            print("Verified success notification.")

            # 3. Admin Login
            await page.click('button[title="پنل مدیریت"]')
            print("Clicked admin panel button.")

            await page.wait_for_selector('text=ورود مدیریت')
            await page.fill('input[placeholder="نام کاربری..."]', 'admin')
            await page.fill('input[type="password"]', 'admin')
            await page.click('button:has-text("ورود به پنل")')
            print("Logged into admin dashboard.")

            # 4. Verify Order in Dashboard
            await page.wait_for_selector('text=داشبورد مدیریت')
            # Look for ORD- which is part of the ID
            await page.wait_for_selector('text=ORD-')
            await page.wait_for_selector('text=اسپرسو دوبل')
            print("Verified order appears in admin dashboard.")

            # Take a screenshot for manual verification if needed
            await page.screenshot(path="verification_result.png")
            print("Screenshot saved to verification_result.png")

        except Exception as e:
            print(f"Verification failed: {e}")
            await page.screenshot(path="verification_error.png")
            raise e
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(run_verification())
