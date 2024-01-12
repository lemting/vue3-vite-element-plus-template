import { ElLoading, ElMessage, ElMessageBox, ElNotification } from 'element-plus'

// 全局通知组件
export const $loading = ElLoading.service
export const $msgbox = ElMessageBox
export const $alert = ElMessageBox.alert
export const $confirm = ElMessageBox.confirm
export const $prompt = ElMessageBox.prompt
export const $notify = ElNotification
export const $message = ElMessage
