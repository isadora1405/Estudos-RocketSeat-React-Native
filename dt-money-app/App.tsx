import { View } from 'react-native';
import './src/styles/global.css'
import NavigationRoutes from '@/routes';
import { AuthContextProvider } from '@/context/auth.context';
import { SnackbarContextProvider } from '@/context/snackbar.context';
import { Snackbar } from '@/components/Snackbar';
import { BottomSheetProvider } from '@/context/bottomsheet.context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TransactionContextProvider } from '@/context/transactions.context';

export default function App() {
  return (
    <View className='flex-1 bg-white'>
      <GestureHandlerRootView className='flex-1'>
        <SnackbarContextProvider>
          <AuthContextProvider>
            <TransactionContextProvider>
              <BottomSheetProvider>
                <NavigationRoutes/>
                <Snackbar />
              </BottomSheetProvider>
            </TransactionContextProvider>
          </AuthContextProvider>
        </SnackbarContextProvider>
      </GestureHandlerRootView>
    </View>
  );
}
