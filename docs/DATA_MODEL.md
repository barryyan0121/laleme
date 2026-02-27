# 数据模型

## users
- `_id` (openid)
- `createdAt`
- `nickname` (匿名显示名)
- `settings` (reminderTime, privacyDefault)

## logs
- `_id`
- `userId`
- `date` (YYYY-MM-DD)
- `count`
- `timeSlots` (array)
- `feeling` (string)
- `note` (string)
- `isPublic` (bool)
- `createdAt`

## posts
- `_id`
- `logId`
- `authorId`
- `content`
- `createdAt`
- `likeCount`
- `commentCount`
- `status` (active/hidden)

## comments
- `_id`
- `postId`
- `authorId`
- `content`
- `createdAt`
- `status`

## likes
- `_id`
- `postId`
- `userId`
- `createdAt`

## reports
- `_id`
- `targetType` (post/comment)
- `targetId`
- `reason`
- `reporterId`
- `createdAt`
- `status`

## moderationQueue
- `_id`
- `targetType`
- `targetId`
- `status`
- `reviewedBy`
- `reviewedAt`
- `action`
