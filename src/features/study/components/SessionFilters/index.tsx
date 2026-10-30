import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { Icon, IconButton, Menu, Text, useTheme } from "react-native-paper";
import { CHANGEABLE_STATUSES } from "@/constants/status";
import { StatusFilter } from "../../types";
import { getStyles } from "./styles";

type FilterOption = {
  value: StatusFilter;
  label: string;
};

const FILTER_OPTIONS: FilterOption[] = [
  { value: "all",       label: "All"       },
  { value: "new",       label: "New"       },
  { value: "translate", label: "Translate" },
  { value: "write",     label: "Write"     },
  { value: "done",      label: "Done"      },
];

const FILTER_LABELS: Record<StatusFilter, string> = Object.fromEntries(
  FILTER_OPTIONS.map((o) => [o.value, o.label])
) as Record<StatusFilter, string>;

type Props = {
  statusFilter: StatusFilter;
  favoritesOnly: boolean;
  onStatusChange: (filter: StatusFilter) => void;
  onToggleFavorites: () => void;
};

export const SessionFilters = ({
  statusFilter,
  favoritesOnly,
  onStatusChange,
  onToggleFavorites,
}: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <View style={styles.row}>
      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <TouchableOpacity
            style={styles.dropdownAnchor}
            onPress={() => setMenuVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={`Filter by status: ${FILTER_LABELS[statusFilter]}`}
            accessibilityHint="Opens status filter menu"
          >
            <Text variant="bodyMedium" style={styles.dropdownLabel}>
              {FILTER_LABELS[statusFilter]}
            </Text>
            <Icon source="chevron-down" size={18} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>
        }
      >
        {FILTER_OPTIONS.map((option) => (
          <Menu.Item
            key={option.value}
            title={option.label}
            trailingIcon={statusFilter === option.value ? "check" : undefined}
            onPress={() => {
              onStatusChange(option.value);
              setMenuVisible(false);
            }}
          />
        ))}
      </Menu>

      <IconButton
        icon={favoritesOnly ? "heart" : "heart-outline"}
        iconColor={favoritesOnly ? theme.colors.error : theme.colors.onSurfaceVariant}
        onPress={onToggleFavorites}
        accessibilityRole="button"
        accessibilityLabel="Filter favorites"
        accessibilityState={{ selected: favoritesOnly }}
      />
    </View>
  );
};