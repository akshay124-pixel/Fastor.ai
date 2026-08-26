# Fastor - Food Delivery App

A complete React UI implementation of the Fastor food delivery mobile application with 4 fully functional screens.

## 🚀 Features

### Screens Implemented:

1. **Sign Up Screen**
   - Phone number input with country code (+91)
   - Custom numeric keyboard with alphabet sublabels
   - Get OTP button with validation
   - Terms & Conditions and Privacy Policy links

2. **OTP Verification Screen**
   - 6-digit OTP input boxes
   - Auto-fill functionality
   - Resend code with countdown timer (30 seconds)
   - Continue button with validation
   - Custom numeric keyboard

3. **Home Screen**
   - Location header with Model Town, New Delhi
   - Phone and message action buttons
   - User name display (Karan)
   - Best Seller carousel with discount badges
   - Promotional banner with 30% OFF offer
   - Popular Items list with product cards
   - Cancel Order and Track Driver action buttons

4. **Product Detail Screen**
   - Large product image display
   - Price display with quantity controls (+/-)
   - Product description
   - Personal portion selection with radio buttons
   - 4 portion options: Personal, Medium, Familee, Jumbo
   - Add to cart button

## 🎨 Design Features

- **Accurate iPhone Status Bar** - Shows time (9:41), signal, wifi, and battery indicators
- **Custom Numeric Keyboard** - iOS-style keyboard with sublabels
- **Orange Theme** - Primary color #FF6B35 matching the screenshots
- **Smooth Animations** - Hover effects, transitions, and interactive elements
- **Responsive Design** - Mobile-first design optimized for phone screens
- **Navigation** - React Router for seamless screen transitions

## 📦 Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router DOM** - Navigation and routing
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling matching the design

## 📱 Navigation Flow

```
Sign Up → OTP Verification → Home → Product Detail
```

- **Sign Up**: Enter 10-digit phone number and click "Get OTP"
- **OTP**: Enter 6-digit code (auto-navigates when complete)
- **Home**: Browse best sellers and popular items
- **Product Detail**: Click any product to view details and customize order

## 🎯 Key Components

### Reusable Components:
- `CustomKeyboard.jsx` - Numeric keyboard used in Sign Up and OTP screens

### Pages:
- `SignUp.jsx` - Phone number input screen
- `OTPVerification.jsx` - Code verification screen
- `Home.jsx` - Main screen with product listings
- `ProductDetail.jsx` - Individual product view

### Styling:
- `index.css` - Global styles and phone container
- `SignUp.css` - Sign up screen styles
- `OTPVerification.css` - OTP screen styles
- `Home.css` - Home screen styles
- `ProductDetail.css` - Product detail screen styles
- `CustomKeyboard.css` - Keyboard component styles

## 🌟 Features Highlights

### Sign Up Screen:
- Real-time phone number formatting (00000 format)
- Button activation only when 10 digits entered
- Custom iOS-style numeric keyboard
- Terms acceptance UI

### OTP Screen:
- Individual boxes for each digit
- Visual feedback when filled (orange border)
- 30-second countdown timer for resend
- Auto-submit when all 6 digits entered

### Home Screen:
- Horizontal scrollable best sellers
- Attractive promotional banner
- Product cards with action buttons
- Location picker interface

### Product Detail Screen:
- Quantity increment/decrement controls
- Multiple portion size options
- Radio button selection
- Price updates based on portion
- Prominent add to cart button

## 📐 Design Specifications

- **Primary Color**: #FF6B35 (Orange)
- **Secondary Colors**: #FFE5DD (Light Orange), #4A90E2 (Blue)
- **Font**: System fonts (San Francisco on iOS)
- **Max Width**: 400px (iPhone-sized)
- **Border Radius**: 8-20px for various elements

## 🔧 Customization

To customize the app:

1. **Colors**: Update color values in CSS files
2. **Products**: Modify the product data in `Home.jsx` and `ProductDetail.jsx`
3. **Location**: Change location text in `Home.jsx`
4. **Phone Number**: Update country code in `SignUp.jsx`

## 📄 Project Structure

```
React.Js/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   └── CustomKeyboard.jsx
│   ├── pages/
│   │   ├── SignUp.jsx
│   │   ├── OTPVerification.jsx
│   │   ├── Home.jsx
│   │   └── ProductDetail.jsx
│   └── styles/
│       ├── SignUp.css
│       ├── OTPVerification.css
│       ├── Home.css
│       ├── ProductDetail.css
│       └── CustomKeyboard.css
└── README.md
```

## 🎭 Mock Data

The app currently uses emoji placeholders for food images:
- 🍕 Pizza
- 🍔 Burger
- 🍝 Pasta
- 🥗 Salad
- 🥤 Shake

Replace these with actual images by updating the image properties in the component files.

## 🚦 Getting Started Guide

1. **First Time**: Start at Sign Up screen
2. **Enter Phone**: Type a 10-digit number using the keyboard
3. **Get OTP**: Click the orange button
4. **Enter Code**: Type any 6 digits
5. **Browse**: Explore the home screen
6. **View Product**: Click any item to see details
7. **Customize**: Select portion size and quantity
8. **Add to Cart**: Click the orange button

## 💡 Tips

- The numeric keyboard only allows 10 digits for phone number
- OTP screen auto-advances when 6 digits are entered
- Resend code is disabled for 30 seconds
- All buttons have hover and active states
- Navigation uses browser back button support

## 📝 Notes

- This is a UI-only implementation (no backend)
- All data is static/mock data
- No actual OTP verification
- No real cart functionality
- No payment processing

Perfect for:
- UI/UX demonstrations
- Frontend portfolios
- React learning projects
- Design implementation practice

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Orange | #FF6B35 | Primary buttons, accents |
| Light Orange | #FFE5DD | Backgrounds, highlights |
| Blue | #4A90E2 | Message icon background |
| Gray | #666666 | Secondary text |
| Black | #000000 | Primary text |
| White | #FFFFFF | Backgrounds |

---

**Built with ❤️ using React and Vite**
