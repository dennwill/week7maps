import * as Location from "expo-location";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import MapView, { Circle, Marker, Polygon, Polyline, PROVIDER_DEFAULT } from "react-native-maps";

export default function App() {
  const [geocodeResult, setGeocodeResult] = useState("Press the button to geocode an address");

  const markers = [
    {
      coordinate: { latitude: -37.721077, longitude: 145.047977 },
      title: "Agora",
      description: "My Coffee",
    },
    {
      coordinate: { latitude: -37.721407, longitude: 145.04653 },
      title: "Beth Gleeson Building",
      description: "My Home away from home",
    },
  ];

  const routeCoordinates = [
    { latitude: -37.725, longitude: 145.04 },
    { latitude: -37.723, longitude: 145.043 },
    { latitude: -37.721407, longitude: 145.04653 },
  ];

  const weeklyPlacesCoordinates = [
    { latitude: -37.718, longitude: 145.042 },
    { latitude: -37.718, longitude: 145.05 },
    { latitude: -37.724, longitude: 145.05 },
    { latitude: -37.724, longitude: 145.042 },
  ];

  const handleGeocode = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission to access location was denied");
      return;
    }

    try {
      const address = "La Trobe University, Bundoora";
      const geocodedLocation = await Location.geocodeAsync(address);

      if (geocodedLocation.length > 0) {
        const { latitude, longitude } = geocodedLocation[0];
        setGeocodeResult(`Geocoded ${address}:\nLat: ${latitude}, Lon: ${longitude}`);
      } else {
        setGeocodeResult("Address not found.");
      }
    } catch (error) {
      setGeocodeResult("Error geocoding address.");
    }
  };

  const renderMarkers = () => {
    return markers.map((marker, index) => (
      <Marker key={index} coordinate={marker.coordinate} title={marker.title} description={marker.description} />
    ));
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: -37.721,
          longitude: 145.046,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
      >
        {renderMarkers()}

        <Circle
          center={{ latitude: -37.721407, longitude: 145.04653 }}
          radius={200}
          strokeColor="rgba(0, 150, 255, 0.5)"
          fillColor="rgba(0, 150, 255, 0.2)"
        />

        {/* Part C: Polyline representing a route */}
        <Polyline
          coordinates={routeCoordinates}
          strokeColor="#FF0000" // Red line
          strokeWidth={4}
        />

        {/* Part C: Polygon representing an area of places visited */}
        <Polygon
          coordinates={weeklyPlacesCoordinates}
          fillColor="rgba(0, 255, 0, 0.2)"
          strokeColor="#00FF00"
          strokeWidth={2}
        />
      </MapView>

      {/* Part D UI: Geocoder Button and Text */}
      <View style={styles.geocoderContainer}>
        <Text style={styles.geocodeText}>{geocodeResult}</Text>
        <Button title="Test GeoCoder" onPress={handleGeocode} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  geocoderContainer: {
    padding: 20,
    backgroundColor: "white",
    alignItems: "center",
  },
  geocodeText: {
    marginBottom: 10,
    textAlign: "center",
    fontSize: 14,
  },
});
