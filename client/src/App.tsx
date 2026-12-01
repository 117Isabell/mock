import { RestaurantList } from './components/RestaurantList';

export function App() {
  return (
    <main className="app">
      <header>
        <h1>Restaurant opening hours</h1>
      </header>
      <RestaurantList />
    </main>
  );
}
