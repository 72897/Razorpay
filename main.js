import feather from 'feather-icons'
import { emiPlan } from './emi.js'
import { chargeFor, settlement } from './fees.js'

feather.replace()

const menuButton = document.getElementById('menu-button')
const menu = document.getElementById('menu')
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('max-lg:hidden') === false
  menuButton.setAttribute('aria-expanded', String(open))
})

const form = document.getElementById('fee-form')
const result = document.getElementById('fee-result')
const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

function showFees() {
  if (!form.checkValidity()) {
    result.textContent = 'Enter a valid amount, fee and number of payments.'
    return
  }
  const { amount, rate, count } = Object.fromEntries(new FormData(form))
  const { fee, gst, net, monthly } = settlement(Number(amount), Number(rate), Number(count))
  result.replaceChildren(
    ...[['Fee', fee], ['GST on fee', gst], ['You receive', net], ['Per month', monthly], [`Charge this to receive ${rupees.format(amount)}`, chargeFor(Number(amount), Number(rate))]].map(([label, value]) => {
      const box = document.createElement('div')
      const term = document.createElement('dt')
      const detail = document.createElement('dd')
      term.className = 'text-sm text-grayText'
      detail.className = 'text-xl font-extrabold'
      term.textContent = label
      detail.textContent = rupees.format(value)
      box.append(term, detail)
      return box
    }),
  )
}
form.addEventListener('input', showFees)
form.addEventListener('submit', (event) => event.preventDefault())
showFees()

const emiForm = document.getElementById('emi-form')

function showEmi() {
  const { amount, rate, months } = Object.fromEntries(new FormData(emiForm))
  const plan = emiForm.checkValidity() ? emiPlan(Number(amount), Number(rate), Number(months)) : null
  document.getElementById('emi-result').textContent = plan
    ? `${rupees.format(plan.instalment)} a month, ${rupees.format(plan.interest)} interest in total`
    : 'Enter a valid price, interest and number of months.'
  document.getElementById('emi-rows').replaceChildren(
    ...(plan?.rows ?? []).map((row) => {
      const line = document.createElement('tr')
      for (const text of [row.month, ...[row.payment, row.interest, row.balance].map((value) => rupees.format(value))]) {
        line.insertCell().textContent = text
      }
      return line
    }),
  )
}
emiForm.addEventListener('input', showEmi)
emiForm.addEventListener('submit', (event) => event.preventDefault())
showEmi()
