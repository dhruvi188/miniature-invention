import * as React from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { alpha, useTheme } from '@mui/material/styles';
import { ChartDataProvider } from '@mui/x-charts/ChartDataProvider';
import { ChartsSurface } from '@mui/x-charts/ChartsSurface';
import { LinePlot } from '@mui/x-charts/LineChart';
import { ChartsXAxis } from '@mui/x-charts/ChartsXAxis';
import { ChartsYAxis } from '@mui/x-charts/ChartsYAxis';
import { useDrawingArea, useXScale } from '@mui/x-charts/hooks';
import { ChartsTooltip } from '@mui/x-charts/ChartsTooltip';
import { ChartsGrid } from '@mui/x-charts/ChartsGrid';
import { ChartsClipPath } from '@mui/x-charts/ChartsClipPath';
import { ChartsAxisHighlight } from '@mui/x-charts/ChartsAxisHighlight';
import { ChartsLegend } from '@mui/x-charts/ChartsLegend';
import { speed } from "../utils/speed";
import { BarPlot } from '@mui/x-charts';

type RecessionPeriod = {
  start: Date;
  end: Date;
  label: string;
};

const recessions = [
  {
    start: new Date('2001-03-01'),
    end: new Date('2001-11-01'),
    label: 'Early 2000s',
  },
  {
    start: new Date('2007-12-01'),
    end: new Date('2009-06-01'),
    label: 'Great Recession',
  },
  { start: new Date('2020-02-01'), end: new Date('2020-04-01'), label: 'COVID-19' },
];

function RecessionBands({ periods }: { periods: RecessionPeriod[] }) {
  const { top, left, width, height } = useDrawingArea();
  const xScale = useXScale();
  const theme = useTheme();
  const labelFill = alpha(theme.palette.text.primary, 0.7);

  return (
    <g>
      {periods.map((p, index) => {
        const xStart = xScale(p.start.getTime());
        const xEnd = xScale(p.end.getTime());
        if (xStart === undefined || xEnd === undefined) {
          return null;
        }

        let textX: number;
        if (xStart >= left && xStart <= left + width) {
          textX = xStart;
        } else if (xEnd >= left && xEnd <= left + width) {
          textX = left;
        } else {
          return null;
        }

        return (
          <React.Fragment key={index}>
            <div style={{ "minHeight": "100px" }} id='lemon'>
              <rect
                x={textX}
                y={top}
                width={Math.min(xEnd, left + width) - textX}
                height={height}
                fill="grey"
                opacity={0.2}
              />
            </div>
            <text
              x={textX}
              y={top - 5}
              textAnchor="start"
              dominantBaseline="auto"
              fill={labelFill}
              fontSize="0.8rem"
              fontWeight={500}
              pointerEvents="none"
            >
              {p.label}
            </text>
          </React.Fragment>
        );
      })}
    </g>
  );
}

export default function NewChart() {
  const clipPathId = React.useId();
  return (
    <Box
      sx={{
        background: "white",
        border: "1px solid #E0E0E0",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          textAlign: "center",
          mb: 2,
          color: "#000000ff",
          fontWeight: 400
        }}
      >
        Internet Speed (in Mbps) Over the Past Week
      </Typography>


      <ChartDataProvider
        experimentalFeatures={{ preferStrictDomainInLineCharts: true }}
        dataset={speed}
        series={[
          {
            type: 'line',
            id: 'downloadSpeed',
            dataKey: 'downloadSpeed',
            label: 'Download Speed (in Mbps)',
            color: '#5865F2',
            showMark: false,
            yAxisId: 'speed-axis',
            curve: 'monotoneX',
            stackOffset: 'silhouette',
            valueFormatter: (value: any) => (value == null ? '' : `${value.toFixed(1)} Mbps`),
          },
        ]}
        xAxis={[
          {
            scaleType: 'time',
            dataKey: 'date',
            tickNumber: 4,
            valueFormatter: (date: Date, ctx: any) => {
              if (ctx.location === "tick") {
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }

              return date.toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
            },
          },
        ]}
        yAxis={[
          {
            scaleType: 'linear',
            valueFormatter: (value: any) => `${value} Mbps`,
            width: 55,
            position: 'left',
            id: "speed-axis",
            min: 0,
            max: 100,
          },
        ]}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
          <ChartsLegend />
        </Box>
        <ChartsSurface>
          <ChartsClipPath id={clipPathId} />
          <RecessionBands periods={recessions} />
          <ChartsGrid horizontal />
          <g clipPath={`url(#${clipPathId})`}>
            <LinePlot />
          </g>
          <ChartsXAxis />
          <ChartsYAxis axisId="speed-axis" label="Speed (in Mbps)" />
          <ChartsAxisHighlight x="line" />
        </ChartsSurface>
        <ChartsTooltip />
        <BarPlot />
      </ChartDataProvider>
    </Box>
  );
}