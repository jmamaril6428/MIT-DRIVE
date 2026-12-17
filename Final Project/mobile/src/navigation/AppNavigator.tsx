/** Bottom tabs (Home, Search), each with a stack so a site detail opens on top of its tab. */
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import SiteDetailScreen from '../screens/SiteDetailScreen';
import { colors } from '../theme/tokens';

export type HomeStackParams = { Home: undefined; SiteDetail: { slug: string; name: string } };
export type SearchStackParams = { Search: undefined; SiteDetail: { slug: string; name: string } };

const HomeStack = createNativeStackNavigator<HomeStackParams>();
const SearchStack = createNativeStackNavigator<SearchStackParams>();
const Tabs = createBottomTabNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: colors.white,
  headerTitleStyle: { fontWeight: '700' as const }
};

function HomeTab() {
  return (
    <HomeStack.Navigator screenOptions={stackOptions}>
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: 'PanHeritage Connect' }} />
      <HomeStack.Screen name="SiteDetail" component={SiteDetailScreen} options={({ route }) => ({ title: route.params.name })} />
    </HomeStack.Navigator>
  );
}

function SearchTab() {
  return (
    <SearchStack.Navigator screenOptions={stackOptions}>
      <SearchStack.Screen name="Search" component={SearchScreen} options={{ title: 'Search sites' }} />
      <SearchStack.Screen name="SiteDetail" component={SiteDetailScreen} options={({ route }) => ({ title: route.params.name })} />
    </SearchStack.Navigator>
  );
}

const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: colors.primary, background: colors.surface } };
const icon = (glyph: string) => ({ color }: { color: string }) => <Text style={{ color, fontSize: 18 }} accessibilityElementsHidden>{glyph}</Text>;

export default function AppNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Tabs.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.slate600, tabBarLabelStyle: { fontWeight: '600' } }}>
        <Tabs.Screen name="HomeTab" component={HomeTab} options={{ title: 'Home', tabBarIcon: icon('⌂'), tabBarAccessibilityLabel: 'Home, heritage sites' }} />
        <Tabs.Screen name="SearchTab" component={SearchTab} options={{ title: 'Search', tabBarIcon: icon('⌕'), tabBarAccessibilityLabel: 'Search heritage sites' }} />
      </Tabs.Navigator>
    </NavigationContainer>
  );
}
