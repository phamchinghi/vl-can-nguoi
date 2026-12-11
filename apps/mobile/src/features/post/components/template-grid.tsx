import { StyleSheet, View } from 'react-native';
import { MESSAGES, type JobTemplateOption } from '@can-nguoi/shared';
import { CUSTOM_TEMPLATE_ID, TEMPLATE_GRID_COLUMNS } from '@/constants/post';
import { SPACING } from '@/theme/tokens';
import { TemplateCard } from './template-card';

const CUSTOM_ICON = '✏️';

interface TemplateGridProps {
  templates: JobTemplateOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

interface GridItem {
  id: string;
  icon: string;
  name: string;
  hint: string;
}

const styles = StyleSheet.create({
  grid: { gap: SPACING.md },
  row: { flexDirection: 'row', gap: SPACING.md },
  filler: { flex: 1 },
});

function toItems(templates: JobTemplateOption[]): GridItem[] {
  const custom = {
    id: CUSTOM_TEMPLATE_ID,
    icon: CUSTOM_ICON,
    name: MESSAGES.post.customTemplate,
    hint: MESSAGES.post.customTemplateHint,
  };
  return [...templates, custom];
}

function chunk(items: GridItem[]): GridItem[][] {
  const rows: GridItem[][] = [];
  for (let start = 0; start < items.length; start += TEMPLATE_GRID_COLUMNS) {
    rows.push(items.slice(start, start + TEMPLATE_GRID_COLUMNS));
  }
  return rows;
}

interface TemplateRowProps {
  row: GridItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function TemplateRow({ row, selectedId, onSelect }: TemplateRowProps) {
  return (
    <View style={styles.row}>
      {row.map((item) => (
        <TemplateCard
          key={item.id || 'custom'}
          {...item}
          isSelected={selectedId === item.id}
          onSelect={onSelect}
        />
      ))}
      {row.length < TEMPLATE_GRID_COLUMNS ? <View style={styles.filler} /> : null}
    </View>
  );
}

// Lưới mẫu theo ngành; ô "Tự soạn" luôn nằm cuối.
export function TemplateGrid({ templates, selectedId, onSelect }: TemplateGridProps) {
  return (
    <View style={styles.grid}>
      {chunk(toItems(templates)).map((row) => (
        <TemplateRow
          key={row[0]?.id || 'row'}
          row={row}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}
    </View>
  );
}
