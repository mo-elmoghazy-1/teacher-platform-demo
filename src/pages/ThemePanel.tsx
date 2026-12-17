import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { applyTheme, contrastRatio, loadPreviewTheme, savePreviewTheme } from '../theme/applyTheme';
import { defaultTheme, fonts, themes, type FontId, type Theme } from '../theme/themes';
import { Button, Card, useToast } from '../components/ui';

const colorFields: Array<{ key: 'brand' | 'ink' | 'canvas' | 'surface' | 'line'; label: string }> = [
  { key: 'brand', label: 'اللون الأساسي' },
  { key: 'ink', label: 'لون الكلام' },
  { key: 'canvas', label: 'خلفية الصفحة' },
  { key: 'surface', label: 'خلفية الكروت' },
  { key: 'line', label: 'الحدود' },
];

/**
 * Theme playground for the owner: pick a preset or any colors, see the whole
 * page change, then copy the result and send it to Claude to make it the default.
 * Choices are saved only in this browser.
 */
export function ThemePanel() {
  const [theme, setTheme] = useState<Theme>(loadPreviewTheme);
  const toast = useToast();

  useEffect(() => {
    applyTheme(theme);
    savePreviewTheme(theme);
  }, [theme]);

  const set = <K extends keyof Theme>(key: K, value: Theme[K]) => setTheme((t) => ({ ...t, id: 'custom', name: 'ثيم خاص بيك', [key]: value }));

  const onBrand = contrastRatio('#FFFFFF', theme.brand);
  const onCanvas = contrastRatio(theme.ink, theme.canvas);

  const copy = async () => {
    const { brand, ink, canvas, surface, line, radius, font } = theme;
    await navigator.clipboard.writeText(JSON.stringify({ brand, ink, canvas, surface, line, radius, font }));
    toast('اتنسخ. ابعته لـ Claude في الشات.', 'ok');
  };

  return (
    <Card className="p-5">
      <h2 className="text-lg font-semibold">جرّب الألوان</h2>
      <p className="mt-1 text-sm text-ink-muted">اختار ثيم جاهز أو غيّر أي لون. الصفحة كلها بتتغير على طول.</p>

      <div className="mt-4 grid grid-cols-5 gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t)}
            aria-pressed={theme.id === t.id}
            className="flex flex-col items-center gap-1.5 rounded-ui border border-line p-2 text-[11px] aria-pressed:border-brand aria-pressed:bg-brand-soft"
          >
            <span className="flex size-8 items-center justify-center rounded-full" style={{ background: t.brand }}>
              {theme.id === t.id && <Check className="size-4 text-white" />}
            </span>
            {t.name}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {colorFields.map((f) => (
          <label key={f.key} className="flex items-center justify-between gap-3 text-sm">
            <span>{f.label}</span>
            <span className="flex items-center gap-2">
              <code className="ltr text-xs text-ink-muted">{theme[f.key].toUpperCase()}</code>
              <input type="color" value={theme[f.key]} onChange={(e) => set(f.key, e.target.value)} className="h-9 w-12 cursor-pointer rounded-ui border border-line bg-surface p-1" />
            </span>
          </label>
        ))}

        <label className="flex items-center justify-between gap-3 text-sm">
          <span>دوران الأطراف</span>
          <span className="flex items-center gap-2">
            <code className="ltr text-xs text-ink-muted">{theme.radius}px</code>
            <input type="range" min={0} max={20} value={theme.radius} onChange={(e) => set('radius', Number(e.target.value))} className="w-32 accent-[var(--brand)]" />
          </span>
        </label>

        <label className="flex items-center justify-between gap-3 text-sm">
          <span>الخط</span>
          <select value={theme.font} onChange={(e) => set('font', e.target.value as FontId)} className="h-9 rounded-ui border border-line bg-surface px-2 text-sm">
            {Object.entries(fonts).map(([id, f]) => <option key={id} value={id}>{f.label}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-5 space-y-1.5 rounded-ui bg-canvas p-3 text-xs">
        <ContrastRow label="الكلام الأبيض على اللون الأساسي" ratio={onBrand} />
        <ContrastRow label="الكلام على خلفية الصفحة" ratio={onCanvas} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <Button size="sm" icon={<Copy className="size-4" />} onClick={copy}>انسخ الثيم</Button>
        <Button size="sm" variant="secondary" icon={<RotateCcw className="size-4" />} onClick={() => setTheme(defaultTheme)}>ارجع للأساسي</Button>
      </div>
    </Card>
  );
}

/** 4.5:1 is the WCAG minimum for normal text. */
function ContrastRow({ label, ratio }: { label: string; ratio: number }) {
  const ok = ratio >= 4.5;
  return (
    <div className="flex justify-between">
      <span>{label}</span>
      <span className={ok ? 'text-ok' : 'font-semibold text-bad'}>
        <span className="num">{ratio.toFixed(1)}</span> {ok ? 'واضح' : 'ضعيف، صعب يتقري'}
      </span>
    </div>
  );
}
