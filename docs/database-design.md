# Database Design Documentation

## Overview
This document outlines the database design for Company X's Inventory Management System using MongoDB.

## Database: `inventory_management`

## Collections Structure

### 1. Users Collection
Stores user information and authentication details.

```javascript
{
  _id: ObjectId,
  username: String,          // Unique username
  email: String,            // Unique email address
  password_hash: String,    // Hashed password
  role: String,            // 'admin', 'user', 'supervisor'
  is_active: Boolean,      // Account status
  created_at: Date,
  updated_at: Date
}