export const unstable_instant = { mode: 'static' }

export default async function Layout({ children }) {
  return (
    <div>
      <p>
        This is a layout with{' '}
        <code>{`unstable_instant = { mode: 'static' }`}</code>.
      </p>
      <hr />
      {children}
    </div>
  )
}
