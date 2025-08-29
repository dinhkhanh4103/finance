import React, {useMemo} from 'react'
import {StyleSheet, View} from 'react-native'
import Svg, {Circle, Line, Polygon} from 'react-native-svg'

type Props = {
  radarData: number[]
  size: number
}

type Point = [number, number]

const svgY = (degrees: number) => degrees + 180

const calculateEdgePointFn =
  (center: number, radius: number) =>
  (degree: number, scale = 1): Point => {
    const degreeInRadians = degToRadians(degree)
    const degreeInRadiansY = degToRadians(svgY(degree))
    return [
      center + Math.cos(degreeInRadians) * radius * scale,
      center + Math.sin(degreeInRadiansY) * radius * scale,
    ]
  }

const degToRadians = (deg: number) => (deg * Math.PI) / 180

const SvgRadarChart = (props: Props) => {
  const viewBoxSize = props.size || 120
  const viewBoxCenter = viewBoxSize * 0.5
  const radius = viewBoxSize * 0.4

  const calculateEdgePoint = useMemo(
    () => calculateEdgePointFn(viewBoxCenter, radius),
    [radius, viewBoxCenter],
  )

  return (
    <View style={styles.container}>
      <Svg
        height={viewBoxSize}
        width={viewBoxSize}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        fill={'none'}>
        <Circle
          cx={viewBoxCenter}
          cy={viewBoxCenter}
          r={radius}
          stroke="black"
          strokeOpacity="0.2"
          strokeWidth="0.5"
          fill="#FFFFFF"
        />

        {[0, 1, 2].map(i => (
          <Circle
            key={`circle_outline_${i}`}
            cx={viewBoxCenter}
            cy={viewBoxCenter}
            r={(i + 1) * radius * 0.25}
            stroke="black"
            strokeOpacity="0.2"
            strokeWidth="0.5"
            fill="transparent"
          />
        ))}

        {[0, 1].map(i => (
          <Line
            key={`cross_hair_${i}`}
            x1={calculateEdgePoint(i * 90)[0]}
            y1={calculateEdgePoint(i * 90)[1]}
            x2={calculateEdgePoint(i * 90 + 180)[0]}
            y2={calculateEdgePoint(i * 90 + 180)[1]}
            stroke="#7C9AEA"
            // strokeOpacity="0.2"
            // strokeWidth="0.5"
            fill="transparent"
          />
        ))}

        <Polygon
          stroke={'#7C9AEA'}
          strokeWidth={0.5}
          // fill={'#50E2C2'}
          // fillOpacity={0.9}
          points={`${props.radarData.map((r, i) => {
            const edgePoint = calculateEdgePoint(i * 90, r / 100)
            return `${edgePoint[0]},${edgePoint[1]}`
          })}`}
        />
        {props.radarData.map((r, i) => {
          const edgePoint = calculateEdgePoint(i * 90, r / 100)
          return <Circle key={i} cx={edgePoint[0]} cy={edgePoint[1]} r={2} fill="#284BAC" />
        })}
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default SvgRadarChart
