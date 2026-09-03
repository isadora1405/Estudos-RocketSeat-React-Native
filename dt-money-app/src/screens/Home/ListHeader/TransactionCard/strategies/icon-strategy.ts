import { MaterialIconsIconName } from "@react-native-vector-icons/material-icons";
import { TransactionCardType } from "..";
import { colors } from "@/shared/colors";
import { TransactionTypes } from "@/shared/enums/transaction-types";

interface IconsData {
  name: MaterialIconsIconName
  color: string
}

export const ICONS: Record<TransactionCardType, IconsData> = {
  [TransactionTypes.REVENUE] : {
    color: colors["accent-brand-light"],
    name: "arrow-circle-up"
  },
  [TransactionTypes.EXPENSE] : {
    color: colors["accent-red"],
    name: "arrow-circle-down"
  },
  total: {
    name: "attach-money",
    color: colors.white
  }
}