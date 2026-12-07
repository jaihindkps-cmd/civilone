import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { C } from './theme';

/** Filled diagram (SFD/BMD/deflection). pts: x,y in data units. */
export function Diagram({ title, xs, ys, unit, color = C.brand, width = 330, height = 140, invert = false, marks = [] }: {
  title: string; xs: number[]; ys: number[]; unit: string; color?: string; width?: number; height?: number; invert?: boolean; marks?: number[];
}) {
  if (!xs.length) return null;
  const pad = 26, W = width - pad * 2, Hh = height - 30;
  const xmax = Math.max(...xs) || 1;
  const vals = ys.map((y) => (invert ? -y : y));
  const ymax = Math.max(0, ...vals), ymin = Math.min(0, ...vals);
  const span = ymax - ymin || 1;
  const X = (x: number) => pad + (x / xmax) * W;
  const Y = (y: number) => 10 + ((ymax - y) / span) * Hh;
  const d = `M ${X(xs[0])} ${Y(0)} ` + xs.map((x, i) => `L ${X(x)} ${Y(vals[i])}`).join(' ') + ` L ${X(xs[xs.length - 1])} ${Y(0)} Z`;
  const iMax = vals.indexOf(ymax), iMin = vals.indexOf(ymin);
  return (
    <View style={{ marginVertical: 6 }}>
      <Text style={{ fontWeight: '700', color: C.ink, marginBottom: 2 }}>{title}</Text>
      <Svg width={width} height={height}>
        <Path d={d} fill={color + '33'} stroke={color} strokeWidth={1.5} />
        <Line x1={pad} y1={Y(0)} x2={pad + W} y2={Y(0)} stroke="#8892A6" strokeWidth={1} />
        {marks.map((m, i) => <Line key={i} x1={X(m)} y1={Y(0) - 5} x2={X(m)} y2={Y(0) + 5} stroke={C.ink} strokeWidth={2} />)}
        {ymax > 1e-9 && <SvgText x={X(xs[iMax])} y={Y(ymax) - 2} fontSize={10} fill={C.ink} textAnchor="middle">{(invert ? -ymax : ymax).toFixed(2)}</SvgText>}
        {ymin < -1e-9 && <SvgText x={X(xs[iMin])} y={Y(ymin) + 11} fontSize={10} fill={C.ink} textAnchor="middle">{(invert ? -ymin : ymin).toFixed(2)}</SvgText>}
        <SvgText x={pad + W} y={height - 4} fontSize={10} fill={C.sub} textAnchor="end">{`x (m) · ${unit}`}</SvgText>
      </Svg>
    </View>
  );
}

/** Beam schematic with supports and loads */
export function BeamSketch({ spans, supports, width = 330 }: { spans: { L: number; w: number; points: { P: number; a: number }[] }[]; supports: string[]; width?: number }) {
  const total = spans.reduce((s, x) => s + x.L, 0) || 1, pad = 20, W = width - 2 * pad, y = 52;
  const X = (x: number) => pad + (x / total) * W;
  let acc = 0;
  const nodes = [0, ...spans.map((s) => (acc += s.L))];
  return (
    <Svg width={width} height={86}>
      {spans.map((sp, i) => {
        const x0 = nodes[i], x1 = nodes[i + 1];
        return (
          <G key={i}>
            {sp.w > 0 && <Rect x={X(x0)} y={y - 20} width={X(x1) - X(x0)} height={12} fill={C.accent + '66'} />}
            {sp.points.map((p, k) => (
              <G key={k}><Line x1={X(x0 + p.a)} y1={y - 34} x2={X(x0 + p.a)} y2={y - 4} stroke={C.bad} strokeWidth={2} /><Polygon points={`${X(x0 + p.a) - 4},${y - 10} ${X(x0 + p.a) + 4},${y - 10} ${X(x0 + p.a)},${y - 3}`} fill={C.bad} /></G>
            ))}
          </G>
        );
      })}
      <Line x1={X(0)} y1={y} x2={X(total)} y2={y} stroke={C.ink} strokeWidth={4} />
      {supports.map((s, i) => {
        const x = X(nodes[i]);
        if (s === 'fixed') return <Rect key={i} x={x - (i === 0 ? 6 : 0)} y={y - 16} width={6} height={32} fill="#8892A6" />;
        if (s === 'pin') return <Polygon key={i} points={`${x},${y + 2} ${x - 8},${y + 16} ${x + 8},${y + 16}`} fill="#8892A6" />;
        return null;
      })}
    </Svg>
  );
}

/** Truss drawing, tension blue, compression red, labels with force */
export function TrussDraw({ nodes, members, forces, width = 330 }: { nodes: { x: number; y: number; sup: string; Fx: number; Fy: number }[]; members: { i: number; j: number }[]; forces?: number[]; width?: number }) {
  if (!nodes.length) return null;
  const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const pad = 26, sc = Math.min((width - 2 * pad) / (maxx - minx || 1), 160 / (maxy - miny || 1));
  const height = (maxy - miny) * sc + 2 * pad + 10;
  const X = (x: number) => pad + (x - minx) * sc, Y = (y: number) => height - pad - (y - miny) * sc;
  return (
    <Svg width={width} height={height}>
      {members.map((m, k) => {
        const a = nodes[m.i], b = nodes[m.j]; if (!a || !b) return null;
        const F = forces?.[k] ?? 0, col = !forces ? C.ink : Math.abs(F) < 1e-6 ? '#9AA3B5' : F > 0 ? C.brand : C.bad;
        return (
          <G key={k}>
            <Line x1={X(a.x)} y1={Y(a.y)} x2={X(b.x)} y2={Y(b.y)} stroke={col} strokeWidth={3} />
            {forces && <SvgText x={(X(a.x) + X(b.x)) / 2} y={(Y(a.y) + Y(b.y)) / 2 - 3} fontSize={9} fill={col} textAnchor="middle">{F.toFixed(1)}</SvgText>}
          </G>
        );
      })}
      {nodes.map((n, i) => (
        <G key={i}>
          <Circle cx={X(n.x)} cy={Y(n.y)} r={4} fill="#fff" stroke={C.ink} strokeWidth={1.5} />
          <SvgText x={X(n.x) + 6} y={Y(n.y) - 6} fontSize={9} fill={C.sub}>{i + 1}</SvgText>
          {n.sup === 'pin' && <Polygon points={`${X(n.x)},${Y(n.y) + 4} ${X(n.x) - 7},${Y(n.y) + 16} ${X(n.x) + 7},${Y(n.y) + 16}`} fill="#8892A6" />}
          {n.sup === 'rollerX' && <Circle cx={X(n.x)} cy={Y(n.y) + 10} r={6} fill="#8892A6" />}
          {n.sup === 'rollerY' && <Circle cx={X(n.x) - 10} cy={Y(n.y)} r={6} fill="#8892A6" />}
          {n.Fy !== 0 && <Line x1={X(n.x)} y1={Y(n.y) + (n.Fy < 0 ? -22 : 22)} x2={X(n.x)} y2={Y(n.y)} stroke={C.accent} strokeWidth={2} />}
        </G>
      ))}
    </Svg>
  );
}

/** Simple horizontal bar list (subjects, S-curve etc.) */
export function Bars({ rows, max = 100, suffix = '%' }: { rows: { label: string; v: number; color?: string }[]; max?: number; suffix?: string }) {
  return (
    <View>
      {rows.map((r) => (
        <View key={r.label} style={{ marginBottom: 6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, color: C.ink, flex: 1 }} numberOfLines={1}>{r.label}</Text>
            <Text style={{ fontSize: 12, color: C.sub }}>{r.v.toFixed(0)}{suffix}</Text>
          </View>
          <View style={{ height: 7, backgroundColor: '#E8ECF4', borderRadius: 5, overflow: 'hidden' }}>
            <View style={{ height: 7, width: `${Math.min(100, (r.v / max) * 100)}%`, backgroundColor: r.color ?? C.brand }} />
          </View>
        </View>
      ))}
    </View>
  );
}

/** Line chart of cumulative series (S-curve) */
export function SCurve({ planned, actual, width = 330, height = 150 }: { planned: number[]; actual: number[]; width?: number; height?: number }) {
  const n = Math.max(planned.length, actual.length, 2), pad = 24;
  const X = (i: number) => pad + (i / (n - 1)) * (width - 2 * pad), Y = (v: number) => height - pad - (v / 100) * (height - 2 * pad);
  const path = (a: number[]) => a.map((v, i) => `${i ? 'L' : 'M'} ${X(i)} ${Y(v)}`).join(' ');
  return (
    <Svg width={width} height={height}>
      <Line x1={pad} y1={Y(0)} x2={width - pad} y2={Y(0)} stroke="#C5CBD8" />
      <Line x1={pad} y1={Y(100)} x2={width - pad} y2={Y(100)} stroke="#EEF0F5" />
      <Path d={path(planned)} stroke={C.sub} strokeDasharray="4 3" strokeWidth={2} fill="none" />
      {actual.length > 0 && <Path d={path(actual)} stroke={C.brand} strokeWidth={2.5} fill="none" />}
      <SvgText x={pad} y={12} fontSize={10} fill={C.sub}>— planned  </SvgText>
      <SvgText x={pad + 70} y={12} fontSize={10} fill={C.brand}>— actual</SvgText>
    </Svg>
  );
}
