import { ImageBackground, ImageSourcePropType, StyleSheet, View } from 'react-native';

interface WaveBackgroundProps {
  source: ImageSourcePropType;
  children?: React.ReactNode;
}

export default function WaveBackground({ source, children }: WaveBackgroundProps) {
  return (
    <ImageBackground source={source} resizeMode="cover" style={StyleSheet.absoluteFillObject}>
      <View style={styles.container}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
