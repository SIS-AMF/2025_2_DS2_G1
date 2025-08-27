import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  createStaticNavigation,
  StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image } from 'react-native';
import newspaper from '../assets/newspaper.png';
import { Home } from './screens/Home';
import AttendeesList from './screens/AttendeesList';
import { HomeTabParamList, RootStackParamList } from '../types';


const HomeTabs = createBottomTabNavigator<HomeTabParamList>({
  screens: {
    Home: {
      screen: Home,
      options: {
        title: 'Evento',
        tabBarIcon: ({ color, size }) => (
          <Image
            source={newspaper}
            tintColor={color}
            style={{
              width: size,
              height: size,
            }}
          />
        ),
      },
    },
  },
});


const RootStack = createNativeStackNavigator<RootStackParamList>({
  screens: {
    HomeTabs: {
      screen: HomeTabs,
      options: {
        title: 'Home',
        headerShown: false,
      },
    },
    AttendeesList: {
      screen: AttendeesList,
      options: {
        title: 'Participantes',
      },
    },
  },
});


export const Navigation = createStaticNavigation(RootStack);