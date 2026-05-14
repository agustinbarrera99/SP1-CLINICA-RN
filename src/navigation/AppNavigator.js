import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EspecialidadesScreen from '../screens/especialidades/EspecialidadesScreen';
import FormEspecialidadesScreen from '../screens/especialidades/FormEspecialidadesScreen';
import MedicosScreen from '../screens/medicos/MedicosScreen';
import FormMedicosScreen from '../screens/medicos/FormMedicosScreen';
import LoginScreen from '../screens/LoginScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const EspecialidadesStack = () => (
    <Stack.Navigator>
        <Stack.Screen name="Especialidades" component={EspecialidadesScreen} />
        <Stack.Screen name="FormEspecialidad" component={FormEspecialidadesScreen} />
    </Stack.Navigator>
)

const MedicosStack = () => (
    <Stack.Navigator>
        <Stack.Screen name="Medicos" component={MedicosScreen} />
        <Stack.Screen name="FormMedico" component={FormMedicosScreen} />
    </Stack.Navigator>
)

const MainTabs = () => (
  <Tab.Navigator>
    <Tab.Screen name="EspecialidadesTab" component={EspecialidadesStack} options={{ title: 'Especialidades', headerShown: false }} />
    <Tab.Screen name="MedicosTab" component={MedicosStack} options={{ title: 'Médicos', headerShown: false }} />
  </Tab.Navigator>
);

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;