import { UserProfile } from "./UserProfile"
const prototype1 = new UserProfile()
prototype1.username = "Eddy"
prototype1.department = "engineering"
prototype1.permissions = { canEditUsers: true, canAccessInternalTools: true, canApproveBudget: false }

const prototype2 = prototype1.clone() as UserProfile

console.log(prototype1)


prototype2.username = "Marv"
prototype2.department = "finance"
prototype2.permissions = { canEditUsers: false, canAccessInternalTools: false, canApproveBudget: true }

console.log(prototype2)

console.log(prototype1 === prototype2)
console.log(prototype1.permissions === prototype2.permissions)