# Comment Feature Implementation

## Overview
The comment feature has been successfully implemented for the FoodieGram project. Users can now add, view, edit, and delete comments on food items.

## Backend Implementation

### 1. Database Model (`src/models/comment.model.js`)
- **Comment Schema:**
  - `id`: Integer, Primary Key, Auto-increment
  - `text`: Text field for comment content
  - `userId`: Foreign Key referencing Users table
  - `foodId`: Foreign Key referencing Foods table
  - `createdAt`: Timestamp (auto-generated)
  - `updatedAt`: Timestamp (auto-generated)

### 2. Controller (`src/controllers/comment.controller.js`)
Provides the following endpoints:

#### `addComment(req, res)`
- **Method:** POST
- **Route:** `/api/comments`
- **Auth:** Required (User)
- **Body:** `{ foodId, text }`
- **Response:** Comment object with user details

#### `getCommentsByFood(req, res)`
- **Method:** GET
- **Route:** `/api/comments/:foodId`
- **Auth:** Not required
- **Response:** Array of comments sorted by newest first

#### `deleteComment(req, res)`
- **Method:** DELETE
- **Route:** `/api/comments/:commentId`
- **Auth:** Required (Own comment only)
- **Response:** Success message

#### `updateComment(req, res)`
- **Method:** PUT
- **Route:** `/api/comments/:commentId`
- **Auth:** Required (Own comment only)
- **Body:** `{ text }`
- **Response:** Updated comment object

### 3. Routes (`src/routes/comment.routes.js`)
Defines all comment-related endpoints with appropriate middleware protection.

### 4. App Integration (`src/app.js`)
Comment routes registered at `/api/comments`

## Frontend Implementation

### 1. Comments Component (`src/components/Comments.jsx`)
- Displays all comments for a food item
- Allows authenticated users to add new comments
- Users can edit/delete their own comments
- Shows user name and timestamp for each comment
- Implements relative time display (e.g., "2m ago", "1h ago")

**Props:**
- `foodId`: The ID of the food item

**Features:**
- Auto-refresh comment list
- Comment count display
- Form validation
- Error handling
- Responsive design

### 2. Food Detail Page (`src/pages/general/FoodDetail.jsx`)
Dedicated page for viewing food details with:
- Full-screen video player with controls
- Food information and description
- Food partner details with contact info
- Comments section
- Like and save functionality

**Route:** `/food/:foodId`

### 3. Styling
- **Comments CSS** (`src/styles/comments.css`):
  - Modern, responsive comment UI
  - Edit/Delete action buttons
  - Form styling
  - Mobile-optimized layout

- **Food Detail CSS** (`src/styles/food-detail.css`):
  - Two-column layout (video + info)
  - Responsive grid
  - Mobile stacking
  - Gradient backgrounds

## Database Migration

### Running the Migration
Execute the migration script to create the comments table:

```bash
node scripts/migrate-add-comments.js
```

Or add it to package.json scripts:
```json
"migrate:comments": "node scripts/migrate-add-comments.js"
```

## Frontend Routes Update
The `AppRoutes.jsx` has been updated to include:
```jsx
<Route path="/food/:foodId" element={<FoodDetail/>} />
```

## Frontend Integration Updates
The home page (`src/pages/general/home.jsx`) has been updated to:
- Add click handlers to food cards that navigate to the detail page
- Preserve existing functionality for the "Visit Store" button

## API Usage Examples

### Add Comment
```javascript
POST /api/comments
Content-Type: application/json
Credentials: include

{
  "foodId": 1,
  "text": "Delicious food! Highly recommend it."
}
```

### Get Comments
```javascript
GET /api/comments/1
```

### Update Comment
```javascript
PUT /api/comments/5
Content-Type: application/json
Credentials: include

{
  "text": "Updated comment text"
}
```

### Delete Comment
```javascript
DELETE /api/comments/5
Credentials: include
```

## Security Features
- Authentication required for adding/editing/deleting comments
- Users can only edit/delete their own comments
- Food item existence validation before adding comments
- Error handling for unauthorized access

## User Experience Features
1. **Comment Display:**
   - User name and timestamp
   - Relative time formatting
   - Numbered comment count

2. **User Actions:**
   - Inline edit functionality
   - Soft delete confirmation
   - Real-time UI updates

3. **Responsive Design:**
   - Mobile-optimized form
   - Touch-friendly buttons
   - Stacked layout on small screens

4. **Visual Feedback:**
   - Hover effects on buttons
   - Loading states
   - Error messages
   - Empty state messaging

## Future Enhancements
- Comment threading/replies
- Comment likes
- Nested comments
- Comment moderation features
- Comment search and filtering
- Pagination for large comment sections
- Rich text editor for comments
- Comment mentions/tagging

## Troubleshooting

### Comments not showing
1. Verify the migration script has run successfully
2. Check that the foodId is correct
3. Ensure API endpoint is accessible

### Can't add comments
1. Verify user is logged in
2. Check authentication cookie
3. Verify JWT token is valid
4. Check network tab for error responses

### Edit/Delete not working
1. Verify you're the comment owner
2. Check authentication status
3. Verify comment ID is valid

## Files Created/Modified

### Created Files:
- `backend/src/models/comment.model.js`
- `backend/src/controllers/comment.controller.js`
- `backend/src/routes/comment.routes.js`
- `backend/scripts/migrate-add-comments.js`
- `frontend/src/components/Comments.jsx`
- `frontend/src/pages/general/FoodDetail.jsx`
- `frontend/src/styles/comments.css`
- `frontend/src/styles/food-detail.css`

### Modified Files:
- `backend/src/app.js`
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/pages/general/home.jsx`
