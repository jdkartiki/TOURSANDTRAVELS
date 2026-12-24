# TravelBookingWebsite — WanderWise Travel

A responsive frontend demonstration built with HTML5, CSS3 and vanilla JavaScript.

## Open the project
1. Extract `TravelBookingWebsite.zip`.
2. Open the folder in Visual Studio (or Visual Studio Code).
3. Open `index.html` in a browser. You can also use the Live Server extension in VS Code.
4. No build or package installation is required.

## Pages
- `index.html` — Home
- `destinations.html` — Destination explorer with search, filters and sorting
- `packages.html` — Tour package listing with search, filters and sorting
- `package-details.html` — Dynamic package details and itinerary
- `booking.html` — Booking form, date validation, price calculation and LocalStorage save
- `my-bookings.html` — Browser-local booking history
- `about.html` — About the agency
- `contact.html` — Enquiry form saved in LocalStorage
- `login.html` — Demo admin login
- `admin.html` — Booking status management and CSV export

## Demo admin credentials
- Username: `admin`
- Password: `admin`

## Demo coupon
`TRAVEL5` adds 5 percentage points to the package discount.

## Important limitations
- This is a frontend-only academic/demo project. LocalStorage data stays in the same browser and is not a shared database.
- Email confirmation is **not configured**. To send real emails, add EmailJS credentials/template or connect a secure backend email API.
- WhatsApp buttons open a pre-filled chat. The visitor must press Send in WhatsApp.
- Admin login is demo-only and is not secure. Use backend authentication for a real deployment.
- Package prices, contact details and images are sample content. Verify and replace them before publishing.
- Images and Google Fonts load from external internet URLs.

## Suggested next improvements
- Configure EmailJS for real booking/enquiry emails.
- Add a backend and database for multi-user bookings.
- Add package CRUD and image upload in the admin area.
- Add customer authentication and secure admin access.
