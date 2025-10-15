import Tabs from './Tabs'
import UsersPage from './UsersPage'

export default function TabsPage() {
  return (
    <Tabs tabs={['RFP Intake', 'Draft Review/Approval', 'Dashboard', 'KB Management']}>
      <div>
        <h2>RFP Intake Form</h2>
        <UsersPage />
      </div>
      <div>
        <h2>Draft Review/Approval</h2>
        <p>This is the Draft Review/Approval page.</p>
      </div>
      <div>
        <h2>Dashboard</h2>
        <p>This is the Dashboard page.</p>
      </div>
      <div>
        <h2>KB Management</h2>
        <p>This is the KB Management page.</p>
      </div>
    </Tabs>
  )
}
