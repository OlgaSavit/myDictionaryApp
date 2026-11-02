import { useState } from "react";
import { TouchableOpacity, View } from "react-native";
import { Icon, IconButton, Menu, SegmentedButtons, Text, useTheme } from "react-native-paper";
import { Stage, StatusFilter } from "../../types";
import { getStyles } from "./styles";

type Props = {
  stage: Stage;
  onStageChange: (stage: Stage) => void;
  statusFilter: StatusFilter;
  onStatusChange: (filter: StatusFilter) => void;
  favoritesOnly: boolean;
  onToggleFavorites: () => void;
  total: number;
};

type FilterOption = { value: StatusFilter; label: string };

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

export const StudyToolbar = ({
  stage,
  onStageChange,
  statusFilter,
  onStatusChange,
  favoritesOnly,
  onToggleFavorites,
  total,
}: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const [menuVisible, setMenuVisible] = useState(false);

  const filterLabel = `${FILTER_LABELS[statusFilter]} · ${total}`;

  return (
    <View style={styles.row}>
      <Menu
        visible={menuVisible}
        onDismiss={() => setMenuVisible(false)}
        anchor={
          <TouchableOpacity
            style={styles.filterAnchor}
            onPress={() => setMenuVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={`Filter: ${filterLabel}`}
          >
            <Text variant="labelLarge" style={styles.filterLabel}>
              {filterLabel}
            </Text>
            <Icon
              source="chevron-down"
              size={16}
              color={theme.colors.onSurfaceVariant}
            />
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
        size={20}
        iconColor={
          favoritesOnly ? theme.colors.error : theme.colors.onSurfaceVariant
        }
        onPress={onToggleFavorites}
        accessibilityLabel="Favorites filter"
        accessibilityState={{ selected: favoritesOnly }}
      />
      <View style={styles.segmentedContainer}>
        <SegmentedButtons
          style={styles.segmented}
          value={stage}
          onValueChange={(v) => onStageChange(v as Stage)}
          density="small"
          buttons={[
            {
              value: "learn",
              icon: "eye-outline",
              label: "",
              accessibilityLabel: "Learn",
              style: styles.segmentedButton,
            },
            {
              value: "translate",
              icon: "translate",
              label: "",
              accessibilityLabel: "Translate",
              style: styles.segmentedButton,
            },
            {
              value: "write",
              icon: "pencil-outline",
              label: "",
              accessibilityLabel: "Write",
              style: styles.segmentedButton,
            },
          ]}
        />
      </View>
    </View>
  );
};