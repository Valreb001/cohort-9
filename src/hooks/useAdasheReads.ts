import { useReadContract, useReadContracts, useConnection } from 'wagmi'
import type { Address } from 'viem'
import { adasheAbi } from '../contracts/adashe-abi'

export type AdasheMember = {
  name: string
  addr: Address
  turn: number
  paymentStatus: number
}

export function useAdasheReads(contractAddress?: Address) {
  const { address: account } = useConnection()
  const enabled = Boolean(contractAddress)

  const base = {
    address: contractAddress,
    abi: adasheAbi,
  } as const

  const noOfPeople = useReadContract({ ...base, functionName: 'noOfPeople', query: { enabled } })
  const maxPeople = useReadContract({ ...base, functionName: 'maxPeople', query: { enabled } })
  const amountPerHead = useReadContract({ ...base, functionName: 'amountPerHead', query: { enabled } })
  const duration = useReadContract({ ...base, functionName: 'duration', query: { enabled } })
  const currentCollector = useReadContract({ ...base, functionName: 'currentCollector', query: { enabled } })
  const peopleWhoHavePaid = useReadContract({ ...base, functionName: 'peopleWhoHavePaid', query: { enabled } })

  const hasPaidFully = useReadContract({
    ...base,
    functionName: 'hasPaidFully',
    args: account ? [account] : undefined,
    query: { enabled: enabled && Boolean(account) },
  })

  const isMember = useReadContract({
    ...base,
    functionName: 'isMember',
    args: account ? [account] : undefined,
    query: { enabled: enabled && Boolean(account) },
  })

  const total = Number(noOfPeople.data ?? 0n)
  const memberIds = Array.from({ length: total }, (_, i) => i + 1)

  const members = useReadContracts({
    contracts: memberIds.map((id) => ({
      address: contractAddress,
      abi: adasheAbi,
      functionName: 'getAdasheMember',
      args: [BigInt(id)] as const,
    })),
    query: { enabled: enabled && total > 0 },
  })

  const collectorId = currentCollector.data
  const collectorMember = useReadContract({
    ...base,
    functionName: 'getAdasheMember',
    args: collectorId !== undefined ? [collectorId] : undefined,
    query: { enabled: enabled && collectorId !== undefined },
  })

  const refetchAll = () => {
    noOfPeople.refetch()
    maxPeople.refetch()
    amountPerHead.refetch()
    duration.refetch()
    currentCollector.refetch()
    peopleWhoHavePaid.refetch()
    hasPaidFully.refetch()
    isMember.refetch()
    members.refetch()
    collectorMember.refetch()
  }

  return {
    account,
    noOfPeople: noOfPeople.data,
    maxPeople: maxPeople.data,
    amountPerHead: amountPerHead.data,
    duration: duration.data,
    currentCollector: currentCollector.data,
    peopleWhoHavePaid: peopleWhoHavePaid.data,
    hasPaidFully: hasPaidFully.data ?? false,
    isMember: isMember.data ?? false,
    members: memberIds.map((id, i) => ({
      id,
      data: members.data?.[i]?.result as AdasheMember | undefined,
    })),
    membersLoading: members.isLoading,
    collectorMember: collectorMember.data,
    isLoading: noOfPeople.isLoading || maxPeople.isLoading || amountPerHead.isLoading,
    refetchAll,
  }
}
