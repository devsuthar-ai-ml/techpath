#!/bin/bash

# TechPath Deployment Script
# This script helps deploy TechPath to various platforms

echo "🚀 TechPath Deployment Script"
echo "============================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js first."
        exit 1
    fi
    print_status "Node.js version: $(node --version)"
}

# Check if npm is installed
check_npm() {
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    print_status "npm version: $(npm --version)"
}

# Install dependencies
install_deps() {
    print_status "Installing dependencies..."
    npm install
    if [ $? -eq 0 ]; then
        print_status "Dependencies installed successfully"
    else
        print_error "Failed to install dependencies"
        exit 1
    fi
}

# Build the project
build_project() {
    print_status "Building the project..."
    npm run build
    if [ $? -eq 0 ]; then
        print_status "Build completed successfully"
    else
        print_error "Build failed"
        exit 1
    fi
}

# Deploy to Vercel
deploy_vercel() {
    print_status "Deploying to Vercel..."
    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI not found. Installing..."
        npm install -g vercel
    fi

    vercel --prod
    if [ $? -eq 0 ]; then
        print_status "Successfully deployed to Vercel!"
        print_status "Your site should be live at the URL shown above"
    else
        print_error "Vercel deployment failed"
        exit 1
    fi
}

# Deploy to Netlify
deploy_netlify() {
    print_status "Deploying to Netlify..."
    if ! command -v netlify &> /dev/null; then
        print_warning "Netlify CLI not found. Installing..."
        npm install -g netlify-cli
    fi

    netlify deploy --prod --dir=dist
    if [ $? -eq 0 ]; then
        print_status "Successfully deployed to Netlify!"
        print_status "Your site should be live at the URL shown above"
    else
        print_error "Netlify deployment failed"
        exit 1
    fi
}

# Deploy to GitHub Pages
deploy_github() {
    print_status "Setting up GitHub Pages deployment..."

    # Check if git is initialized
    if [ ! -d ".git" ]; then
        print_error "Git repository not found. Please initialize git first:"
        echo "git init"
        echo "git add ."
        echo "git commit -m 'Initial commit'"
        echo "git remote add origin https://github.com/YOUR_USERNAME/techpath.git"
        echo "git push -u origin main"
        exit 1
    fi

    # Install gh-pages
    npm install --save-dev gh-pages

    # Add deploy script to package.json
    if ! grep -q "deploy" package.json; then
        # This would need to be done manually or with jq
        print_warning "Please add this to your package.json scripts section:"
        echo '"deploy": "gh-pages -d dist"'
        echo '"predeploy": "npm run build"'
    fi

    print_status "To deploy to GitHub Pages, run:"
    echo "npm run deploy"
    print_status "Then enable GitHub Pages in your repository settings"
}

# Main menu
show_menu() {
    echo
    echo "Choose deployment option:"
    echo "1) Vercel (Recommended - Free & Easy)"
    echo "2) Netlify (Free & Good)"
    echo "3) GitHub Pages (Completely Free)"
    echo "4) Build only (for manual deployment)"
    echo "5) Exit"
    echo
    read -p "Enter your choice (1-5): " choice
}

# Main script
main() {
    print_status "Starting TechPath deployment..."

    check_node
    check_npm
    install_deps
    build_project

    show_menu

    case $choice in
        1)
            deploy_vercel
            ;;
        2)
            deploy_netlify
            ;;
        3)
            deploy_github
            ;;
        4)
            print_status "Build completed! Upload the 'dist' folder to your hosting provider."
            ;;
        5)
            print_status "Goodbye!"
            exit 0
            ;;
        *)
            print_error "Invalid choice. Please run the script again."
            exit 1
            ;;
    esac

    print_status "🎉 Deployment completed successfully!"
    print_status "Don't forget to:"
    echo "1. Set up your Firebase project and update .env"
    echo "2. Configure Razorpay for payments"
    echo "3. Set up your domain (optional)"
    echo "4. Test all features thoroughly"
}

# Run main function
main