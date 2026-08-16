import { formatNote } from './format.mjs'

const note = formatNote({
  title: '别 pip 装错 dsh',
  body: [
    'PyPI 上那个抢命令的包，子命令是 doctor 和 chat。',
    '官方 CLI 是 scoped 的 dsh 包。今天仍是 0.1.0-rc.6。',
    '帮助里该有 profile、web、plugin，不该有 doctor。',
  ],
  tags: ['DeepSeek', 'dsh', 'Agent'],
})

console.log(note)
