# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): None
- What I asked for: None
- What I kept, changed or rejected, and why: None
- One thing the AI got wrong and how I fixed it: None

## Week 2

- Tool(s): Copilot in VSCode, Gemini
- What I asked for: Help with an error where App.jsx was not recognizing my file names.
- What I kept, changed or rejected, and why: I restarted TypeScript since there is an error in the system, it mistakenly thought there is a file named Vendors.js in my folder when it is supposed to be vendors.js.
- One thing the AI got wrong and how I fixed it: Gemini thought I named the file wrong, I used Copilot instead.

## Week 3

- Tool(s): ChatGPT
- What I asked for: In CartItem.jsx, i asked to help with the adding the quantity the items. Also, in App.jsx i asked for help with showing the vendor cards and menu list. There were also errors in vendors.json which is resolved using ChatGPT.
- What I kept, changed or rejected, and why: I kept most of the codes except the quantity adding. Most of the codes managed to resolve the errors, and it was align with our learnings.
- One thing the AI got wrong and how I fixed it: The AI codes for adding the quantity was wrong, the button to add quantity did not work. I had to go back and check everything line by line and realized what the error was. I fixed the codes myself.
- I also used ChatGPT to help with my personal feature, Daily Special with Countdown. The countdown for now only works on one date, and when the countdown runs out, the item can't be added to cart, it needs to be manually edited in vendors.json to change the time and date.

## Week 4

- Tool(s): ChatGPT
- What I asked for: Firstly, there was an error where my vendor cards and menu cards were not showing in the home page. Chatgpt helped find where my mistake was. Then, chatgpt helped me in updating my personal feature, daily special, based on the changes in week 4. I also asked it to explain the codes for the daily special.
- What I kept, changed or rejected, and why: The error i had was in vendorcard.jsx, where the return line was inside the Link. I kept the changes made for the code suggested by chatgpt. All of the daily special codes were kept.
- One thing the AI got wrong and how I fixed it: The ai thought there was an error in vendors.json and the codes calling for vendors.json. I checked the previous lab sheet, and there was nothing wrong with it.

## Week 5

- Tool(s): ChatGPT
- What I asked for: I asked for help with an error and also with updating my personal feature
- What I kept, changed or rejected, and why: I kept the codes for most of the personal feature part, and decided to create a new hook for the personal feature called useDailySpecialSchedule.
- One thing the AI got wrong and how I fixed it: The AI gave a lot of debugging options for the error which didn't help. I decided to ask a friend that had already completed his task, and the error was in some lines of code in Register Page.

## Week 6

- Tool(s): ChatGPT
- What I asked for: There was an error in HomePage where a function from my personal feature was no longer working properly due to additions from week 6 codes
- What I kept, changed or rejected, and why: I kept the updated code for now (before updating personal feature for week 6)
- One thing the AI got wrong and how I fixed it: None
- For the personal feature, I asked ChatGPT to help with integrating it to Firebase and Firestore. Also, AI helped with the implementation of DailySpecial.jsx and HomePage.jsx so the feature workd with Firestore updates. I reviewed and tested all suggestions before implementing it.

## Week 7

- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to help with my personal feature, where vendors can select a daily special, set the expiry time from the dashboard, and display a countdown to students
- What I kept, changed or rejected, and why: I kept the Firestore integration and also the security rules after testing. I also kept the codes for the daily special. There was an error with the daily special where the link to the vendor appeared both in the home page and also in the vendor's page. So, I added a prop to ensure the vendor menu link appears only on the main vendor page.
- One thing the AI got wrong and how I fixed it: The AI removed the vendor menu link completely when I only wanted it to appear on the home page. It was fixed by adding a new prop, showVendorLink.

## Week 8

- Tool(s): ChatGPT
- What I asked for: npm run test:run gave an error and I asked for help with that. Also, I asked for help with the testing for my personal feature.
- What I kept, changed or rejected, and why: I deleted and reinstalled the testing library as suggested by the AI. I kept the test cases for my personal feature and made sure to understand how it works and the formatting.
- One thing the AI got wrong and how I fixed it: None

## Week 9

- Tool(s): ChatGPT
- What I asked for: I asked for help setting up the PWA manifest, app icons, service worker, offline support, install button amd my personal feature shortcut.
- What I kept, changed or rejected, and why: I used the suggested code for the manifest, service worker and install prompt. I adjusted the header to use the existing styling, used the downloaded icons and added the Today's Special shortcut to the existing homepage.
- One thing the AI got wrong and how I fixed: When adding the shortcut for daily special (my personal feature), the AI suggested a code that assumes daily special has its own page. So i had to change the shortcut to "/" as the URL instead.
