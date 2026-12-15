# Lagom Lab

A Shopify theme for a fictional minimalist clothing store, built with Liquid.

**Live store:** https://graduation-project-oscar.myshopify.com (password in the report)

## Features

- Start page with hero and featured products
- Collection pages with category navigation
- Product pages with size and color variants
- Cart and contact page
- No custom JavaScript, everything works with HTML forms
- Accessible, 100 in Lighthouse accessibility
- Playwright tests of the purchase flow

## Tech

Shopify, Liquid, CSS, Shopify CLI, Playwright, TypeScript

## Run locally

npm install
shopify theme dev --store <store-name> --store-password <password>

## Run tests

Start the preview first, then in another terminal:

npm run test:e2e
