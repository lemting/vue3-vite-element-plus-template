import axios from 'axios'
import qs from 'qs'
import _ from 'lodash'
import { CONST_APP } from '@/common/constant'
import router from '@/router'
import { $message } from '@/utils/toast'

// 创建实例
const instance = axios.create({
  baseURL: CONST_APP.REQUEST_BASE_URL,
  // 统一超时时间，如有某个接口需要设置不同超时时间，可在调用接口是传入超时时间来覆盖这个超时时间
  timeout: 30 * 1000,
  responseType: 'json',
  // 请求是否携带cookie
  // withCredentials: true,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  }
})

// 返回报错信息
function rejectByError(code, msg) {
  return Promise.reject({
    errorNo: code,
    errorInfo: msg
  })
}

// 请求拦截器
instance.interceptors.request.use(
  config => {
    // const token = Cookies.get('token')
    // config.data = Object.assign(
    //   // 固定默认参数
    //   {
    //     token
    //   },
    //   config.data
    // )
    // header添加token
    // config.headers.token = token

    // 表单类请求，data字段需要序列化处理
    if (/x-www-form-urlencoded/.test(config.headers['Content-Type'])) {
      config.data = qs.stringify(config.data)
    }

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  res => {
    const { data } = res
    // 为空直接返回
    if (!data) return
    // 判断是否报错
    const errorNo = _.get(data, 'errorNo')
    // 未登录 || 失效
    if ([1004, 1005].includes(errorNo)) {
      // 清除登录信息
      // clearLoginInfo()
      // 跳转登录页面
      // router.push({ name: 'login' })
      return rejectByError('0', _.get(data, 'errorInfo'))
    } else if (errorNo) {
      // 其他errorNo则抛出错误
      return Promise.reject(data)
    }
    return data
  },
  err => {
    console.error('请求异常', err)
    const { error_info = '网络异常，请稍后再试' } = err
    return rejectByError('-1', error_info)
  }
)

export default instance

export const axiosPost = (url, config) => payload =>
  instance.post(url, payload, config).catch(err => {
    if (!_.get(payload, 'custom_alert_error')) {
      if (typeof err.errorNo === 'undefined') {
        $message.error(err)
      } else if (err.errorNo !== '0' && err.errorNo !== 0) {
        $message.error(err.errorInfo)
      }
    }
    return Promise.reject(err)
  })
