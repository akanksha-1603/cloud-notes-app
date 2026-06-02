# Backend API Endpoints Guide

## Teams API Endpoints

### Get All Teams
```
GET /api/teams
Headers: Authorization: Bearer {token}
Response: Team[]
```

### Create Team
```
POST /api/teams
Headers: Authorization: Bearer {token}
Body: { name: String, description?: String }
Response: Team
```

### Get Team Details
```
GET /api/teams/:teamId
Headers: Authorization: Bearer {token}
Response: Team
```

### Update Team
```
PUT /api/teams/:teamId
Headers: Authorization: Bearer {token}
Body: { name?: String, description?: String, isPublic?: Boolean }
Response: Team
```

### Delete Team
```
DELETE /api/teams/:teamId
Headers: Authorization: Bearer {token}
Response: { message: "Team deleted" }
```

### Invite Member to Team
```
POST /api/teams/:teamId/invite
Headers: Authorization: Bearer {token}
Body: { email: String }
Response: { message: "Invitation sent" }
```

### Accept Team Invitation
```
POST /api/teams/:teamId/accept
Headers: Authorization: Bearer {token}
Response: Team
```

### Remove Member from Team
```
DELETE /api/teams/:teamId/members/:userId
Headers: Authorization: Bearer {token}
Response: { message: "Member removed" }
```

### Change Member Role
```
PUT /api/teams/:teamId/members/:userId/role
Headers: Authorization: Bearer {token}
Body: { role: "admin" | "editor" | "viewer" }
Response: Team
```

---

## Comments API Endpoints

### Get Comments for Note
```
GET /api/notes/:noteId/comments
Headers: Authorization: Bearer {token}
Response: Comment[]
```

### Add Comment to Note
```
POST /api/notes/:noteId/comments
Headers: Authorization: Bearer {token}
Body: { content: String, mentions?: [{ userId, username }] }
Response: Comment
```

### Update Comment
```
PUT /api/notes/:noteId/comments/:commentId
Headers: Authorization: Bearer {token}
Body: { content: String }
Response: Comment
```

### Delete Comment
```
DELETE /api/notes/:noteId/comments/:commentId
Headers: Authorization: Bearer {token}
Response: { message: "Comment deleted" }
```

### Add Reply to Comment
```
POST /api/notes/:noteId/comments/:commentId/replies
Headers: Authorization: Bearer {token}
Body: { content: String, mentions?: [{ userId, username }] }
Response: Comment
```

### Resolve Comment
```
PUT /api/notes/:noteId/comments/:commentId/resolve
Headers: Authorization: Bearer {token}
Response: Comment
```

---

## Note Collaboration Endpoints

### Get Collaborators
```
GET /api/notes/:noteId/collaborators
Headers: Authorization: Bearer {token}
Response: Collaborator[]
```

### Add Collaborator
```
POST /api/notes/:noteId/collaborators
Headers: Authorization: Bearer {token}
Body: { userId: String, permission: "view" | "edit" | "admin" }
Response: Note
```

### Update Collaborator Permission
```
PUT /api/notes/:noteId/collaborators/:userId
Headers: Authorization: Bearer {token}
Body: { permission: "view" | "edit" | "admin" }
Response: Note
```

### Remove Collaborator
```
DELETE /api/notes/:noteId/collaborators/:userId
Headers: Authorization: Bearer {token}
Response: Note
```

### Share Note with Team
```
POST /api/notes/:noteId/share-with-team
Headers: Authorization: Bearer {token}
Body: { teamId: String, permission: "view" | "edit" | "admin" }
Response: Note
```

---

## User Endpoints (Enhanced)

### Get User by Username
```
GET /api/users/username/:username
Headers: Authorization: Bearer {token}
Response: User
```

### Get User Online Status
```
GET /api/users/:userId/status
Headers: Authorization: Bearer {token}
Response: { userId: String, isOnline: Boolean, lastSeen: Date }
```

### Update User Online Status
```
PUT /api/users/status
Headers: Authorization: Bearer {token}
Body: { isOnline: Boolean }
Response: User
```

### Search Users
```
GET /api/users/search?q={query}
Headers: Authorization: Bearer {token}
Response: User[]
```

---

## WebSocket Events

### Connection Events
```javascript
// Client emits
socket.emit('joinNote', { noteId, userId, username });

// Server emits
socket.on('userOnline', { userId, username });
socket.on('userOffline', { userId });
```

### Editing Events
```javascript
// Client emits
socket.emit('noteUpdate', { noteId, content, userId, username });
socket.emit('userTyping', { noteId, userId, username });
socket.emit('userStopTyping', { noteId, userId });
socket.emit('cursorUpdate', { noteId, userId, position });

// Server emits
socket.on('contentChange', { content, userId, username, timestamp });
socket.on('typing', { userId, username });
socket.on('stopTyping', { userId });
socket.on('cursorChange', { userId, position });
```

### Comments Events
```javascript
// Client emits
socket.emit('commentAdded', { noteId, comment });

// Server emits
socket.on('newComment', comment);
```

---

## Implementation Checklist

- [ ] Create Team routes
- [ ] Create Comment routes
- [ ] Create collaboration routes
- [ ] Enhance User routes
- [ ] Implement WebSocket handlers
- [ ] Add permission middleware
- [ ] Add validation middleware
- [ ] Add error handling
- [ ] Add logging
- [ ] Test all endpoints

## Example Route Files

### teams/teamRoutes.js
```javascript
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', auth, getTeams);
router.post('/', auth, createTeam);
router.get('/:teamId', auth, getTeam);
router.put('/:teamId', auth, updateTeam);
router.delete('/:teamId', auth, deleteTeam);
router.post('/:teamId/invite', auth, inviteMember);
router.post('/:teamId/accept', auth, acceptInvite);
router.delete('/:teamId/members/:userId', auth, removeMember);

module.exports = router;
```

### notes/commentRoutes.js
```javascript
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/:noteId/comments', auth, getComments);
router.post('/:noteId/comments', auth, addComment);
router.put('/:noteId/comments/:commentId', auth, updateComment);
router.delete('/:noteId/comments/:commentId', auth, deleteComment);
router.post('/:noteId/comments/:commentId/replies', auth, addReply);

module.exports = router;
```

---

## Error Handling

All endpoints should return standard error responses:

```javascript
{
  success: false,
  message: "Error message",
  error: "SPECIFIC_ERROR_CODE"
}
```

### Common Error Codes
- `UNAUTHORIZED`: Missing or invalid token
- `FORBIDDEN`: User doesn't have permission
- `NOT_FOUND`: Resource not found
- `INVALID_DATA`: Invalid request data
- `INTERNAL_ERROR`: Server error

---

**Last Updated**: May 8, 2026
**Status**: Ready for Implementation
