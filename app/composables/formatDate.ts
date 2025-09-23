export function formatDate(date: any): string {
  const d = new Date(date)

  const year = d.getFullYear()
  const month = d.toLocaleString("en-US", { month: "long" })
  const day = d.getDate()

  return `${month} ${day}, ${year}`
}
