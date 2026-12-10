import { ParamListBase, useNavigation } from '@react-navigation/native';
import { useLayoutEffect } from 'react';
import {
  NativeStackNavigationProp,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';

type HeaderOptions = Pick<
  NativeStackNavigationOptions,
  'headerTitle' | 'headerRight' | 'headerLeft'
>;

type IProps = {
  title: string;
  headerRight?: () => React.ReactNode;
  headerLeft?: () => React.ReactNode;
};

export const useCustomHeader = ({ title, headerRight, headerLeft }: IProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();

  useLayoutEffect(() => {
    const options: HeaderOptions = {
      headerTitle: title,
      headerRight,
      headerLeft,
    };

    navigation.setOptions(options);
  }, [headerLeft, headerRight, navigation, title]);
};
