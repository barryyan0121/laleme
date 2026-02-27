# 云函数接口

## login
- 说明: 获取 openid 并初始化 user
- 输出: user

## logUpsert
- 说明: 新增或更新记录
- 输入: log
- 输出: log

## logList
- 说明: 按日期范围获取记录
- 输入: dateFrom, dateTo
- 输出: logs

## logStats
- 说明: 统计周/月
- 输入: range
- 输出: stats

## postCreate
- 说明: 从日志创建匿名动态
- 输入: logId, content
- 输出: post

## postList
- 说明: 动态分页
- 输入: cursor, limit
- 输出: posts

## postLike/postUnlike
- 说明: 点赞/取消点赞
- 输入: postId
- 输出: likeCount

## commentCreate/commentList
- 说明: 评论创建/列表
- 输入: postId, content
- 输出: comments

## reportCreate
- 说明: 举报内容
- 输入: targetType, targetId, reason
- 输出: report

## moderationReview
- 说明: 审核动作
- 输入: targetType, targetId, action
- 输出: status

## exportData
- 说明: 导出用户数据
- 输入: format (csv/json)
- 输出: fileUrl
