  import MapView from '@/components/MapView';
  import ChartsView from '@/components/ChartsView';
  import AlertsView from '@/components/AlertsView';

  function Dashboard() {
      return (
          <div>
              <MapView />
              <ChartsView />
              <AlertsView />
          </div>
      );
  }
  export default Dashboard;
  