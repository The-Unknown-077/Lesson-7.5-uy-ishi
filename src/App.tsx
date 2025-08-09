import { memo } from 'react';
import { lazy } from 'react';
const Student = lazy(() => import('./components/Student'));

const App = () => {
  return (
    <div className="App">
      <Student />
    </div>
  );
};

export default memo(App);