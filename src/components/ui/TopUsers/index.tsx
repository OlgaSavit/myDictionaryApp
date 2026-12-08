import { IUserInfo } from '@/store/user/types';
import { DataTable, Text } from 'react-native-paper';
import { ScrollView } from 'react-native';

type TopUsersProps = {
  topUsers: IUserInfo[];
};

export const TopUsers = ({ topUsers }: TopUsersProps) => (
  <ScrollView showsVerticalScrollIndicator={false}>
    <Text style={{ textAlign: 'center' }} variant="headlineSmall">
      Top 10 Users
    </Text>
    <DataTable>
      <DataTable.Header style={{ minHeight: 40 }}>
        <DataTable.Title textStyle={{ lineHeight: 18 }}>№</DataTable.Title>
        <DataTable.Title textStyle={{ lineHeight: 18 }}>User</DataTable.Title>
        <DataTable.Title numeric textStyle={{ lineHeight: 18 }}>
          Done
        </DataTable.Title>
        <DataTable.Title numeric textStyle={{ lineHeight: 18 }}>
          Tested
        </DataTable.Title>
      </DataTable.Header>

      {topUsers.map((item, index) => (
        <DataTable.Row style={{ minHeight: 36 }} key={item.id}>
          <DataTable.Cell style={{ paddingVertical: 4 }}>{index + 1}</DataTable.Cell>
          <DataTable.Cell style={{ paddingVertical: 4 }}>{item.name}</DataTable.Cell>
          <DataTable.Cell style={{ paddingVertical: 4 }} numeric>
            {item.statistic.wordsDone}
          </DataTable.Cell>
          <DataTable.Cell style={{ paddingVertical: 4 }} numeric>
            {item.statistic.words}
          </DataTable.Cell>
        </DataTable.Row>
      ))}
    </DataTable>
  </ScrollView>
);
