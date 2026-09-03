import { AppButton } from "@/components/AppButton"
import { AppInput } from "@/components/AppInput"
import { PublicStackParamList } from "@/routes/PublicRoutes"
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"
import { ActivityIndicator, Text, View } from "react-native"
import {yupResolver} from "@hookform/resolvers/yup"
import { schema } from "./schema"
import { useAuthContext } from "@/context/auth.context"
import { AxiosError } from "axios"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { colors } from "@/shared/colors"

export interface FormRegisterParams {
  email: string
  name:string
  password: string
  confirmPassword: string
}

export const RegisterForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormRegisterParams>({
    defaultValues: {
      confirmPassword: "",
      email: "",
      name: "",
      password: "",
    },
    resolver: yupResolver(schema)
  })

  const {handleRegister} = useAuthContext()
  const {handleError} = useErrorHandler()
  const navigation = useNavigation<NavigationProp<PublicStackParamList>>()

  const onSubmit = async(userData: FormRegisterParams) => {
    try {
      await handleRegister(userData)
    } catch (error) {
      handleError(error, "Falha ao cadastrar usuário")
    }
  }

  return <>
    <AppInput
      control={control}
      name="name"
      label="Name"
      placeholder="Seu nome"
      leftIconName="person"
    />

    <AppInput
      control={control}
      name="email"
      label="Email"
      placeholder="mail@example.com"
      leftIconName="mail-outline"
    />

     <AppInput
      control={control}
      name="password"
      label="SENHA"
      placeholder="Sua senha"
      leftIconName="lock-outline"
      secureTextEntry
    />

    <AppInput
      control={control}
      name="confirmPassword"
      label="SENHA"
      placeholder="Confirme sua senha"
      leftIconName="lock-outline"
      secureTextEntry
    />

    <View className="flex-1 justify-between mt-8 mb-6 min-h-[250px]">
      <AppButton onPress={handleSubmit(onSubmit)} iconName="arrow-forward">
        {
          isSubmitting ? <ActivityIndicator color={colors.white}/> : "Cadastrar"
        }
      </AppButton>

      <View>
        <Text className="mb-6 text-gray-300 text-base">
          Já possui uma conta?
        </Text>
        <AppButton onPress={() => navigation.navigate("Login")} iconName="arrow-forward" mode="outline">Acessar</AppButton>
      </View>
    </View>

  </>
}