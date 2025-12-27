import React from 'react';

// Basic Layout
export const Container = ({ children, className = '', fluid, ...props }: any) => (
    <div className={`container mx-auto px-4 ${fluid ? 'w-full' : ''} ${className}`} {...props}>
        {children}
    </div>
);

export const Row = ({ children, className = '', ...props }: any) => (
    <div className={`flex flex-wrap -mx-4 ${className}`} {...props}>
        {children}
    </div>
);

export const Col = ({ children, className = '', xs, sm, md, lg, xl, ...props }: any) => (
    <div className={`w-full px-4 ${className}`} {...props}>
        {children}
    </div>
);

// Media
export const Media = ({ children, className = '', ...props }: any) => (
    <div className={`flex items-start ${className}`} {...props}>
        {children}
    </div>
);

// Forms
export const Form = ({ children, className = '', ...props }: any) => (
    <form className={`${className}`} {...props}>
        {children}
    </form>
);

export const FormGroup = ({ children, className = '', ...props }: any) => (
    <div className={`mb-4 ${className}`} {...props}>
        {children}
    </div>
);

export const Label = ({ children, className = '', ...props }: any) => (
    <label className={`block text-sm font-medium text-gray-700 mb-1 ${className}`} {...props}>
        {children}
    </label>
);

export const Input = ({ className = '', type = 'text', ...props }: any) => (
    <input
        type={type}
        className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${className}`}
        {...props}
    />
);

export const Button = ({ children, className = '', color = 'primary', ...props }: any) => {
    const baseClass = "px-4 py-2 rounded-md font-medium transition-colors";
    const colors: any = {
        primary: "bg-primary-600 text-white hover:bg-primary-700",
        secondary: "bg-gray-600 text-white hover:bg-gray-700",
        danger: "bg-red-600 text-white hover:bg-red-700",
        success: "bg-green-600 text-white hover:bg-green-700",
        link: "text-primary-600 hover:underline bg-transparent"
    };
    return (
        <button className={`${baseClass} ${colors[color] || colors.primary} ${className}`} {...props}>
            {children}
        </button>
    );
};

// Navigation
export const Nav = ({ children, className = '', navbar, ...props }: any) => (
    <nav className={`flex ${className}`} {...props}>{children}</nav>
);
Nav.Link = ({ children, className = '', ...props }: any) => <a className={`block px-4 py-2 hover:bg-gray-100 ${className}`} {...props}>{children}</a>;
Nav.Item = ({ children, className = '', ...props }: any) => <div className={` ${className}`} {...props}>{children}</div>;

// Table
export const Table = ({ children, className = '', ...props }: any) => (
    <div className="overflow-x-auto">
        <table className={`min-w-full divide-y divide-gray-200 ${className}`} {...props}>{children}</table>
    </div>
);

export const Tab = ({ children }: any) => <>{children}</>;
Tab.Container = ({ children }: any) => <div className="tab-container">{children}</div>;
Tab.Content = ({ children }: any) => <div className="tab-content mt-4">{children}</div>;
Tab.Pane = ({ children, eventKey, ...props }: any) => <div className={`tab-pane ${props.className || ''}`}>{children}</div>;

export const TabContent = Tab.Content;
export const TabPane = Tab.Pane;
export const NavItem = Nav.Item;
export const NavLink = Nav.Link;

// Others
export const Card = ({ children, className = '', ...props }: any) => (
    <div className={`bg-white shadow rounded-lg overflow-hidden ${className}`} {...props}>{children}</div>
);
export const CardHeader = ({ children, className = '', ...props }: any) => (
    <div className={`px-6 py-4 border-b ${className}`} {...props}>{children}</div>
);

export const Collapse = ({ children, isOpen, ...props }: any) => (
    <div className={`${isOpen ? 'block' : 'hidden'}`} {...props}>{children}</div>
);

export const Modal = ({ children, isOpen, size = 'md', className = '', ...props }: any) => {
    const sizes: any = {
        sm: 'max-w-sm',
        md: 'max-w-lg',
        lg: 'max-w-4xl',
        xl: 'max-w-7xl'
    };
    return isOpen ? (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 ${className}`}>
            <div className={`bg-white rounded-lg w-full ${sizes[size] || sizes.md} overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto`}>
                {children}
            </div>
        </div>
    ) : null;
};
export const ModalBody = ({ children }: any) => <div>{children}</div>;
export const ModalHeader = ({ children }: any) => <div className="text-xl font-bold mb-4">{children}</div>;

// Dropdowns (Simplified)
export const Dropdown = ({ children, ...props }: any) => <div className="relative inline-block text-left" {...props}>{children}</div>;
export const DropdownToggle = ({ children, ...props }: any) => <Button {...props}>{children}</Button>;
export const DropdownMenu = ({ children, ...props }: any) => <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded-md z-10 hidden group-hover:block" {...props}>{children}</div>;
export const DropdownItem = ({ children, ...props }: any) => <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" {...props}>{children}</a>;

export const InputGroup = ({ children, ...props }: any) => <div className="flex" {...props}>{children}</div>;
export const InputGroupText = ({ children, ...props }: any) => <div className="px-3 py-2 bg-gray-100 border border-r-0 rounded-l-md" {...props}>{children}</div>;
export const ButtonDropdown = Dropdown;
export const Spinner = ({ children, className = '', ...props }: any) => (
    <span className={`inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white ${className}`} role="status" {...props}>
        {children}
    </span>
);
