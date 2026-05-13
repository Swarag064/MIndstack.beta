import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../convex/_generated/api'
import * as React from 'react'
import * as d3 from 'd3'
import { Sparkles, LayoutGrid, Network, Info } from 'lucide-react'

export const Route = createFileRoute('/knowledge')({
  component: KnowledgePage,
})

function KnowledgePage() {
  const userId = "guest"
  const { data: graphData } = useSuspenseQuery(convexQuery(api.knowledge.getGraphData, { userId }))
  const svgRef = React.useRef<SVGSVGElement>(null)

  const [isClient, setIsClient] = React.useState(false)
  React.useEffect(() => {
    setIsClient(true)
  }, [])

  React.useEffect(() => {
    if (!isClient || !svgRef.current || !graphData.nodes.length) return

    const width = svgRef.current.parentElement?.clientWidth || 800
    const height = 600

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [0, 0, width, height])

    svg.selectAll('*').remove()

    const simulation = d3.forceSimulation(graphData.nodes as any)
      .force('link', d3.forceLink(graphData.links).id((d: any) => d.id).distance(100))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))

    const link = svg.append('g')
      .attr('stroke', 'rgba(255, 255, 255, 0.1)')
      .selectAll('line')
      .data(graphData.links)
      .join('line')

    const node = svg.append('g')
      .selectAll('g')
      .data(graphData.nodes)
      .join('g')
      .call(d3.drag<any, any>()
        .on('start', (event, d) => {
          if (!event.active) simulation.alphaTarget(0.3).restart()
          d.fx = d.x; d.fy = d.y
        })
        .on('drag', (event, d) => {
          d.fx = event.x; d.fy = event.y
        })
        .on('end', (event, d) => {
          if (!event.active) simulation.alphaTarget(0)
          d.fx = null; d.fy = null
        }))

    node.append('circle')
      .attr('r', (d: any) => 5 + d.mastery * 15)
      .attr('fill', (d: any) => d3.interpolatePurples(0.3 + d.mastery * 0.7))
      .attr('stroke', '#fff')
      .attr('stroke-width', 1)

    node.append('text')
      .text((d: any) => d.name)
      .attr('x', 12)
      .attr('y', 4)
      .attr('fill', '#f5f0e8')
      .attr('font-size', '10px')
      .attr('font-weight', 'bold')

    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y)

      node.attr('transform', (d: any) => `translate(${d.x},${d.y})`)
    })

    return () => simulation.stop()
  }, [graphData])

  return (
    <div className="space-y-8 h-full flex flex-col">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Knowledge Organiser</h1>
          <p className="text-gray-500 mt-1 uppercase tracking-wider text-xs font-semibold">Module 6 — Info Architecture</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg">
          <button className="p-2 bg-white/10 rounded-md text-white shadow-lg"><Network size={18} /></button>
          <button className="p-2 text-gray-500 hover:text-white"><LayoutGrid size={18} /></button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1 min-h-0">
        <div className="lg:col-span-3 bg-[#1e1e2e] rounded-2xl border border-white/5 relative overflow-hidden flex flex-col">
          <div className="absolute top-4 left-4 z-10">
            <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-[10px] font-bold rounded-full uppercase border border-purple-500/30 flex items-center gap-1">
              <Sparkles size={10} />
              AI Force-Directed Graph
            </span>
          </div>
          <svg ref={svgRef} className="flex-1 w-full" />
          <div className="absolute bottom-4 right-4 text-[10px] text-gray-500 bg-black/40 p-2 rounded-lg backdrop-blur-sm">
             <p>Nodes sized by Mastery Level</p>
             <p>Links generated from AI concept analysis</p>
          </div>
        </div>

        <div className="space-y-6">
          <section className="dashboard-card border-l-4 border-purple-500">
             <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Knowledge Gaps</h2>
             <div className="space-y-3">
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                   <div className="flex items-center gap-2 text-red-400 font-bold uppercase text-[10px]">
                     <Info size={12} />
                     <span>Priority Gap</span>
                   </div>
                   <p className="text-xs font-medium mt-1">Stochastic Gradient Descent</p>
                   <p className="text-[10px] text-gray-500 mt-1">Mentioned in 3 papers but missing from your notes.</p>
                </div>
                <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                   <p className="text-xs font-medium">Auto-Encoders</p>
                   <p className="text-[10px] text-gray-500 mt-1">Last studied 4 months ago. Mastery decaying.</p>
                </div>
             </div>
          </section>

          <section className="dashboard-card border-l-4 border-teal-500">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Concepts Hierarchy</h2>
            <div className="space-y-2">
               {['Machine Learning', 'Computer Vision', 'NLP'].map(subject => (
                 <div key={subject} className="flex items-center justify-between text-xs p-2 hover:bg-white/5 rounded transition-colors cursor-pointer group">
                   <span className="text-gray-400 group-hover:text-white">{subject}</span>
                   <span className="text-[10px] text-gray-600">12 Concepts</span>
                 </div>
               ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
