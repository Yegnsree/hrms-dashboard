import './Dashboard.css'
import Welcome from '../Welcome/Welcome'
import Calendar from '../Calendar/Calendar'
import Summary from '../Summary/Summary'
import ProfileCard from '../ProfileCard/ProfileCard'
import Team from '../Team/Team'
import Onboarding from '../Onboarding/Onboarding'
import Checklist from '../Checklist/Checklist'
import Graph from '../Graph/Graph'
import TaskBoard from '../TaskBoard/TaskBoard'

function Dashboard() {
  return (
    <div className="dashboard-grid">

      <div className="dashboard-left">
        <Welcome />
        <Calendar />
        <Summary />
      </div>

      <div className="dashboard-middle">
        <ProfileCard />
        <Team />
      </div>

      <div className="dashboard-right">
        <Onboarding />
        <Checklist />
        <Graph />
      </div>

      <TaskBoard />

    </div>
  )
}

export default Dashboard