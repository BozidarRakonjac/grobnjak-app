import MapView, { Marker } from 'react-native-maps';
import { useLocalSearchParams } from 'expo-router';

type Grave = {
  graveId: number;
  name: string;
  cemetery: string;
  location: { latitude: number; longitude: number };
};

type SearchResult = {
  graves: Grave[];
  center: { latitude: number; longitude: number } | null;
};

export default function MapScreen() {
  const params = useLocalSearchParams();
  const dataParam = params.data;

  const dataString = Array.isArray(dataParam) ? dataParam[0] : dataParam;

  const searchResult: SearchResult = dataString
    ? JSON.parse(dataString as string) || { graves: [], center: null }
    : { graves: [], center: null };

  const gravesData = searchResult.graves ?? [];

  const initialRegion = searchResult.center
    ? { ...searchResult.center, latitudeDelta: 0.01, longitudeDelta: 0.01 }
    : { latitude: 45.2671, longitude: 19.8335, latitudeDelta: 0.05, longitudeDelta: 0.05 };

  return (
    <MapView style={{ flex: 1 }} initialRegion={initialRegion}>
      {gravesData.map((g: Grave, i: number) => (
        <Marker
          key={i}
          coordinate={g.location}
          title={g.name}
          description={`${g.cemetery} - ID: ${g.graveId}`}
        />
      ))}
    </MapView>
  );
}