import { useFetch } from '../Hooks/useFetch.js';

import Places from './Places.jsx';
import Error from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js';
import { fetchAvailablePlaces } from '../http.js';

//We want to pass this as fetchFn so it must yield a Promise
async function fetchSortedPlaces() {
  const places = await fetchAvailablePlaces();
  
  //Converting a non Promise based feature (API) into a promise based feature
  return new Promise((resolve) => {

    //We are promisifying the below code to turn it into a Promise by wrapping it inside Promise Class
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        places,
        position.coords.latitude,
        position.coords.longitude
      );
      
      resolve(sortedPlaces);  //Promise resolves to a value(sortedPlaces) when resolve() is called
    });
    
  });
}

export default function AvailablePlaces({ onSelectPlace }) {
  // const [isFetching, setIsFetching] = useState(false);
  // const [availablePlaces, setAvailablePlaces] = useState([]);
  // const [error, setError] = useState();
  
  const {isFetching , error , fetchedData: availablePlaces } = useFetch(fetchSortedPlaces , []);



 
  if (error) {
    return <Error title="An error occurred!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching place data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
