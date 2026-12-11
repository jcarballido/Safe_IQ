import type z from "zod"
import dataManipulation from "../../services/dataManipulation.services"
import type { SpecifcationRowSchema } from "../../types/message.schema"

type SpecificationTableProps = {
	specs: z.infer<typeof SpecifcationRowSchema>[]
}

const SpecificationTable = ({ specs }: SpecificationTableProps ) => {

	console.log("SPECS PASSED INTO TABLE:")
	console.log(specs)

	if(specs.length === 0) {
		console.log("No specs listed")
		return
	}

	const headers = Object.keys(specs[0]) as (keyof typeof specs[number])[]
	const convertedHeaders = dataManipulation.capitalizeFirstChar(headers)

	return (
		<div className="w-full overflow-x-auto rounded-xl border border-gray-300/70 bg-white/60 shadow-sm dark:border-white/10 dark:bg-black/10
			[&::-webkit-scrollbar]:h-2
			[&::-webkit-scrollbar]:w-2
			[&::-webkit-scrollbar-thumb]:rounded-full
			[&::-webkit-scrollbar-thumb]:bg-gray-400/60
			dark:[&::-webkit-scrollbar-thumb]:bg-gray-500/60
			[scrollbar-width:thin]
			[scrollbar-color:rgba(156,163,175,0.7)_transparent]
			dark:[scrollbar-color:rgba(107,114,128,0.7)_transparent]"
		>
			<table className="w-full min-w-full border-collapse whitespace-nowrap text-sm">
				<thead>
					<tr className="text-gray-500 dark:text-gray-400">
						{
							convertedHeaders.map(header => {
								return (
									<th className={`
									border-b border-gray-300/80 bg-gray-100/80 px-4 py-3
									text-xs font-semibold uppercase tracking-wider
									dark:border-white/10 dark:bg-white/5
									${header === "Model"
											? 'text-left'
											: header === "Waterproof"
												? 'text-center'
												: 'text-right'}`} >
										{header}
									</th>
								)
							})
						}
					</tr>
				</thead>
				<tbody className="[&_tr:last-child_td]:border-b-0">
					{
						specs.map((spec, index) => {
							return (
								<tr
									key={index}
									className="transition-colors odd:bg-white/40 even:bg-gray-50/60 hover:bg-red-50/80 dark:odd:bg-transparent dark:even:bg-white/[0.02] dark:hover:bg-[#FF4B50]/10"
								>
									{
										Object.entries(spec).map(([key, value]) => {
											return (
												<td className={`
													border-b border-gray-200/80 px-4 py-3 align-middle
													text-gray-700 dark:border-white/5 dark:text-gray-200
													${key === "model" ? "font-semibold text-gray-900 dark:text-white" : ""}
													${typeof value === "number"
														? "text-right tabular-nums"
														: typeof value === "boolean"
															? "text-center"
															: "text-left"}
												`}>
													{typeof value === 'boolean'
														? value
															? "Yes"
															: "No"
														: value}
												</td>
											)
										})
									}
								</tr>
							)
						})
					}
				</tbody>
			</table>
		</div>
	)
}
export default SpecificationTable