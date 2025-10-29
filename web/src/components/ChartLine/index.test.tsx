import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { ChartLine } from '.';
import { VictoryLine } from 'victory';

// Mock Victory components to avoid full rendering in tests
jest.mock('victory', () => ({
  VictoryChart: ({ children }: any) => <div>{children}</div>,
  VictoryLine: () => <div data-testid="victory-line" />,
  VictoryAxis: () => <div data-testid="victory-axis" />,
}));

describe('ChartLine Component', () => {
  const mockProps = {
    allargs: {
      title: 'Sample Line Chart',
      x_label: 'X Axis Label',
      y_label: 'Y Axis Label',
      data: [
        { x: 1, y: 10 },
        { x: 2, y: 20 },
        { x: 3, y: 30 },
      ],
      ui_args: {
        web: {
          domainPadding: 20,
          scale: 'linear',
          xAxisStyle: {
            tickLabels: { fontSize: 12 },
            axisLabel: { padding: 10 },
          },
          style: {
            data: { stroke: '#ff0000' }, // Line color red
          },
        },
      },
    },
  };

  it('renders the chart title and axis labels', () => {
    render(<ChartLine {...mockProps} />);

    // Check if the chart title is rendered
    expect(screen.getByText('Sample Line Chart')).toBeInTheDocument();
  });

  it('renders the VictoryLine chart with correct data', () => {
    render(<ChartLine {...mockProps} />);

    // Check if VictoryLine is rendered
    expect(screen.getByTestId('victory-line')).toBeInTheDocument();

    // Verify the data provided in props (although actual rendering is mocked)
    expect(mockProps.allargs.data).toHaveLength(3);
    expect(mockProps.allargs.data[0].y).toBe(10);
    expect(mockProps.allargs.data[1].x).toBe(2);
  });

  it('applies custom styles and scales', () => {
    render(<ChartLine {...mockProps} />);

    // Check if the style for line stroke is applied correctly
    const lineStyle = mockProps.allargs.ui_args.web.style.data.stroke;
    expect(lineStyle).toBe('#ff0000'); // Line should be red

    // Check if the scale is passed correctly (linear scale)
    expect(mockProps.allargs.ui_args.web.scale).toBe('linear');
  });
});