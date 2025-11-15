# 🔐 Vault Manager - Password Vault Application

A modern, responsive password vault application built with React and Vite. Securely store, organize, and manage your website credentials with an elegant dark-themed interface.

## 📸 Screenshots
![alt text](image.png)
![alt text](image-1.png)

## ✨ Features

### 🔐 **Password Management**
- **Secure Storage**: Store website credentials safely with encrypted-like interface
- **Visual Organization**: Color-coded categories with custom favicon colors
- **Smart URL Parsing**: Automatically extracts website names from URLs

### 🎨 **User Interface**
- **Modern Dark Theme**: Professional dark mode design with gradient backgrounds
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Animated Elements**: Smooth transitions and hover effects
- **Accessibility**: Semantic HTML with ARIA support

### 🔍 **Search & Organization**
- **Live Search**: Real-time filtering across website names, categories, and usernames
- **Smart Sorting**: Sort by date (newest/oldest) or name (ascending/descending)
- **Categories**: Organize passwords into 8 predefined categories
  - Social, Video, Design, Streaming
  - Productivity, Entertainment, Shopping, Music

### 📝 **Form Features**
- **Comprehensive Validation**: Client-side validation for all form fields
- **URL Validation**: Ensures proper URL format with http/https protocol
- **Password Strength**: Minimum 6 characters with maximum limit
- **Error Handling**: Real-time error clearing as user types
- **Auto-reset**: Form clears automatically after successful submission

### ⏰ **Dynamic Content**
- **Time-based Greetings**: Changes based on time of day (Morning/Afternoon/Evening/Night)
- **Live Date Display**: Shows current day and date
- **Auto-updates**: Refreshes every minute

## 🛠️ Technology Stack

### **Frontend Framework**
- **React 18**: Modern React with hooks and functional components
- **Vite**: Lightning-fast build tool and development server
- **JavaScript**: ES6+ features with modern syntax

### **Styling & UI**
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Custom Design**: Unique gradient backgrounds and modern UI patterns
- **Responsive Grid**: CSS Grid and Flexbox for layouts

### **Development Tools**
- **No External Form Libraries**: Manual form handling for better control
- **No Validation Libraries**: Custom validation implementation
- **No Router**: Single-page application (SPA)

## 🚀 Quick Start

### **Prerequisites**
- Node.js (v14 or higher)
- npm or yarn package manager

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vault-manager/react-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5174
   ```

### **Build for Production**
```bash
npm run build
```

### **Preview Production Build**
```bash
npm run preview
```

## 📁 Project Structure

```
react-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── BookmarkForm.jsx     # Add bookmark form with validation
│   │   ├── Footer.jsx           # Application footer
│   │   ├── Header.jsx           # Header with time-based greeting
│   │   ├── NoResults.jsx        # Empty state component
│   │   ├── PasswordCard.jsx     # Individual password card component
│   │   └── SearchFilter.jsx     # Search and sort functionality
│   ├── App.css                  # Global styles
│   ├── App.jsx                  # Main application component
│   ├── index.css                # Tailwind CSS imports
│   └── main.jsx                 # React entry point
├── package.json
├── README.md
└── vite.config.js
```

## 🎯 Core Features Explained

### **Password Card Generation**
Each password card displays:
- **Website Icon**: Custom colored initials (2 characters)
- **Website Name**: Extracted from URL
- **Category**: Color-coded category tag
- **Username**: Associated username/email
- **Password**: Hidden/visible toggle functionality

### **Smart URL Processing**
```javascript
// Example: "https://www.facebook.com/profile"
// Extracts: "facebook" → "Facebook" with initials "Fb"
```

### **Form Validation Rules**
- **Website URL**: Required, valid URL format
- **Favicon Color**: Required color selection
- **Category**: Must select from predefined options
- **Username**: Required, minimum 2 characters
- **Password**: Required, 6-50 characters

### **Search Functionality**
Search across multiple fields:
- Website names (e.g., "Facebook")
- Categories (e.g., "Social")
- Usernames
- Full URLs (e.g., "facebook.com")

### **Sorting Options**
1. **Date Sorting**:
   - Newest First (Default)
   - Oldest First
2. **Name Sorting**:
   - Alphabetical (A-Z)
   - Reverse Alphabetical (Z-A)

## 🎨 Design System

### **Color Palette**
- **Background**: Neutral-900 (dark)
- **Cards**: Neutral-800/900 with subtle gradients
- **Primary**: Blue-500/600
- **Text**: White with neutral variations
- **Error**: Red-400 for validation messages

### **Typography**
- **Headings**: Font-semibold, tracking-tight
- **Body**: Font-normal, neutral-300
- **Labels**: Uppercase, tracking-wider
- **Helper Text**: text-xs, neutral-500

### **Spacing**
- **Padding**: Standard 4, 6, 8 Tailwind units
- **Gaps**: Consistent spacing using gap utilities
- **Responsive**: px-4 for mobile, centered for larger screens

## 🔧 Development Notes

### **State Management**
- Uses React useState for local state
- No external state management libraries
- Prop drilling for component communication

### **Performance Optimizations**
- Memoized components where needed
- Efficient filtering and sorting
- Minimal re-renders

### **Browser Compatibility**
- Modern browsers (ES6+)
- Responsive design for all screen sizes
- Touch-friendly mobile interface

## 🛡️ Security Considerations

- **Client-side only**: No server communication
- **Local storage**: Passwords exist only in component state
- **No persistence**: Data resets on page refresh (demo purposes)
- **Production note**: Add backend integration for actual storage

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Vite for the lightning-fast build tool
- The open-source community for inspiration and tools

---

**⚡ Built with passion for modern web development**