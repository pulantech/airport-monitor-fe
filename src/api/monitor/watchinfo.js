import request from '@/utils/request'

// 查询登录日志列表
export function list(query) {
  return request({
    url: '/monitor/watchinfo/list',
    method: 'get',
    params: query
  })
}

// 删除登录日志
export function delWatchinfo(infoId) {
  return request({
    url: '/monitor/watchinfo/' + infoId,
    method: 'delete'
  })
}

// 解锁用户登录状态
export function unlockWatchinfo(userName) {
  return request({
    url: '/monitor/watchinfo/unlock/' + userName,
    method: 'get'
  })
}

// 清空登录日志
export function cleanWatchinfo() {
  return request({
    url: '/monitor/watchinfo/clean',
    method: 'delete'
  })
}
