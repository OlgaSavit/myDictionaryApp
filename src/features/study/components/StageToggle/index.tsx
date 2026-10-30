import { View } from "react-native";
import { IconButton, useTheme } from "react-native-paper";
import { Stage } from "../../types";
import { getStyles } from "./styles";

type StageConfig = {
  stage: Stage;
  icon: string;
  label: string;
};

const STAGES: StageConfig[] = [
  { stage: "learn",     icon: "eye-outline",     label: "Learn"     },
  { stage: "translate", icon: "translate",        label: "Translate" },
  { stage: "write",     icon: "pencil-outline",   label: "Write"     },
];

type Props = {
  stage: Stage;
  onStageChange: (stage: Stage) => void;
};

export const StageToggle = ({ stage, onStageChange }: Props) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.row} accessibilityRole="toolbar" accessibilityLabel="Study stage">
      {STAGES.map((config) => {
        const isActive = config.stage === stage;
        return (
          <IconButton
            key={config.stage}
            icon={config.icon}
            size={22}
            iconColor={isActive ? theme.colors.primary : theme.colors.onSurfaceVariant}
            style={[styles.button, isActive && styles.buttonActive]}
            onPress={() => onStageChange(config.stage)}
            accessibilityRole="button"
            accessibilityLabel={config.label}
            accessibilityState={{ selected: isActive }}
          />
        );
      })}
    </View>
  );
};