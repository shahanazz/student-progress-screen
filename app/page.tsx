import { StudentHeader } from '@/components/StudentHeader'
import { WelcomeSection } from '@/components/WelcomeSection'
import { OverviewStats } from '@/components/OverviewStats'
import { TopicGrid } from '@/components/TopicGrid';


export default function Home() {
  return (
    <div>
     <main className='flex-1'>
      <StudentHeader />
      <WelcomeSection />
      <OverviewStats />
      <TopicGrid />
     </main>
    </div>
  );
}
