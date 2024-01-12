export const CONST_APP = {
  /** 接口服务地址 */
  API_URL: import.meta.env.VITE_API_URL || '',
  /** 接口基础地址 */
  REQUEST_BASE_URL: `${import.meta.env.VITE_API_URL || ''}/xxxxx`
}

/**
 * 操作类型
 */
export const OPERATOR = {
  /** add-新增 */
  ADD: 'add',
  /** mod-修改 */
  MOD: 'mod',
  /** del-删除 */
  DEL: 'del',
  /** original-原始数据 */
  ORIGINAL: 'original'
}

/**
 * 操作类型名称
 */
export const OPERATOR_NAME = {
  /** add-新增 */
  add: '新增',
  /** mod-修改 */
  mod: '修改',
  /** del-删除 */
  del: '删除',
  /** original-原始数据 */
  original: '原始数据'
}
