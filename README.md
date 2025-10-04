

# React Component Library with Storybook

This project contains a React component library built with Vite, TypeScript, and Storybook. It includes three main components: Input, Toast, and SidebarMenu.

### Install Dependencies

```bash
npm install
```

### Run Storybook

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006`

### Run Application

```bash
npm run dev
```

### Build

```bash
npm run build
```

## Components

### 1. Input Component

Smart input component with support for different types, password visibility toggle, and clearing functionality.

#### Key Features:
- ✅ Support for different types (text, password, email, number, tel, url)
- ✅ Password visibility toggle with icon
- ✅ Clear field button (appears when text is entered)
- ✅ Error states with messages and hints
- ✅ Different sizes (small, medium, large)
- ✅ Style variants (default, outlined, filled)
- ✅ Label and validation support

#### Screenshots:
![Input Component - Different Types](./public/images/Screenshot%202025-10-04%20191125.png)
![Input Component - Different Types](./public/images/Screenshot%202025-10-04%20191134.png)
![Input Component - Different Types](./public/images/Screenshot%202025-10-04%20191143.png)


### 2. Toast Component

Component for displaying messages with animations and automatic closing.

#### Key Features:
- ✅ Message types (success, error)
- ✅ Automatic closing with configurable time
- ✅ Bottom-right position
- ✅ Show and hide animations
- ✅ Progress bar for time display
- ✅ Manual close option
- ✅ Title and message support

#### Screenshots:
![Toast Component - Default](./public/images/Screenshot%202025-10-04%20191219.png)
![Toast Component - Nested](./public/images/Screenshot%202025-10-04%20191403.png)
![Toast Component - Complex](./public/images/Screenshot%202025-10-04%20191412.png)

### 3. SidebarMenu Component

Sidebar menu with nested elements and sliding animation.

#### Key Features:
- ✅ Nested menus
- ✅ Sliding animation from the right
- ✅ Icon and badge support for elements
- ✅ Close on ESC or backdrop click
- ✅ Configurable width (default 320px)
- ✅ Disabled state support for elements
- ✅ Active element state
- ✅ Configurable closing on element click
- ✅ Body scroll lock when menu is open
- ✅ Optional menu title

#### Screenshots:
![SidebarMenu Component - Success](./public/images/Screenshot%202025-10-04%20191426.png)
![SidebarMenu Component - Error](./public/images/Screenshot%202025-10-04%20191437.png)
![SidebarMenu Component - Without Title](./public/images/Screenshot%202025-10-04%20191442.png)
![SidebarMenu Component - Without Close Button](./public/images/Screenshot%202025-10-04%20191446.png)
