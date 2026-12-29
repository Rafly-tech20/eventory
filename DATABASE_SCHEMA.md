# EVENTORA Database Schema (Supabase / PostgreSQL)

This document outlines the normalized database structure for Phase 1 and beyond.

## Core Tables

### companies
- id (uuid, pk)
- name (text)
- address, city, phone, email
- logo_url
- created_at

### users (extends Supabase auth.users)
- id (uuid, pk, references auth.users)
- company_id (uuid)
- full_name (text)
- role (text) -- enum: super_admin, company_director, project_manager, etc.
- department (text)
- phone (text)
- is_active (boolean)
- created_at

### roles & permissions
- roles table
- permissions table
- role_permissions junction

### clients
- id (uuid, pk)
- company_id
- name, organization
- email, phone
- type (school, university, corporate, government)
- city, address
- created_at

### leads
- id (uuid, pk)
- company_id
- client_id
- title
- event_type
- estimated_budget (numeric)
- stage (new_inquiry, contacted, meeting, proposal_sent, negotiation, won, lost)
- assigned_to (user_id)
- next_follow_up (date)
- notes (text)
- created_at

### projects
- id (uuid, pk)
- company_id
- code (text, unique)
- name
- client_id
- category
- location
- start_date, end_date
- project_manager_id
- budget (numeric)
- expected_participants (int)
- status (planning, proposal, approved, preparation, production, event_day, completed, archived)
- progress (int)
- created_at

### tasks
- id (uuid, pk)
- project_id
- title, description
- status (todo, in_progress, review, done)
- assignee_id
- due_date
- priority (low, medium, high, critical)
- created_at

## Row Level Security (RLS)

All tables should have RLS policies based on:
- company_id matching the user's company
- Role-based access for sensitive modules (finance, HR)
- Project-level access for assigned team members

## Future Tables (Phases 2–6)

- venues, venue_objects, zones
- rundowns, rundown_items
- participants, schools, competition_categories, scores, winners
- crew, crew_shifts
- assets, inventory_transactions
- vendors, quotations, purchase_orders, invoices, expenses, payments
- documents
- incidents, risk_register
- notifications

---

This schema supports the full EVENTORA specification while remaining modular for phased implementation.
