import _ from 'lodash'

export function assignWithDefault(objectVal, sourceVal) {
  return _.isUndefined(sourceVal) || sourceVal === null ? objectVal : sourceVal
}

// 渲染日期 例如: 2022-02-12
export function renderDate(date) {
  let d = '' + date
  if (d.length < 8) {
    d = '00000000'.substring(d.length)
  }
  return d.substring(0, 4) + '-' + d.substring(4, 6) + '-' + d.substring(6, 8)
}

// 渲染时间 例如 09:09:09
export function renderTime(time) {
  let d = '' + time
  if (d.length < 6) {
    d = '000000'.substring(d.length)
  }
  return d.substring(0, 2) + ':' + d.substring(2, 4) + ':' + d.substring(4, 6)
}

// 渲染日期和时间
export function renderDateTime(date, time) {
  return renderDate(date) + ' ' + renderTime(time)
}
