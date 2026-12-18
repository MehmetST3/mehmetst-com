import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const login = 'MehmetST3'
const query = `query($login:String!) {
  user(login:$login) {
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
  }
}`
const response = execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`, '-f', `login=${login}`], {
  timeout: 15000, encoding: 'utf8',
})
const calendar = JSON.parse(response).data.user.contributionsCollection.contributionCalendar
const days = calendar.weeks.flatMap(week => week.contributionDays)
const start = days[0].date
const counts = days.map(({ contributionCount, date }, index) => {
  const expected = new Date(start)
  expected.setUTCDate(expected.getUTCDate() + index)
  if (!Number.isSafeInteger(contributionCount) || contributionCount < 0 || expected.toISOString().slice(0, 10) !== date) {
    throw new Error(`Invalid or missing GitHub contribution day at ${date}`)
  }
  return contributionCount
})
const total = counts.reduce((sum, count) => sum + count, 0)
if (total !== calendar.totalContributions || counts.length < 365 || new Date(start).getUTCDay() !== 0) {
  throw new Error('Incomplete GitHub calendar; keeping the previous snapshot')
}
writeFileSync(new URL('../src/activity.json', import.meta.url), JSON.stringify({ login, start, counts }) + '\n')
console.log(login, start, days.at(-1).date, total, 'contributions,', counts.filter(Boolean).length, 'active days')
