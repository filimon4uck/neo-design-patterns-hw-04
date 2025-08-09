import { UserProfilePrototype } from "./UserProfilePrototype";

export class UserProfile implements UserProfilePrototype {
    public username: string = "";
    public department: 'finance' | 'engineering' | 'marketing' = "finance";
    public permissions: {
        canEditUsers: boolean;
        canApproveBudget: boolean;
        canAccessInternalTools: boolean;
    } = {canEditUsers:false, 
        canApproveBudget: false,
        canAccessInternalTools:false
  };
    
    clone(): UserProfilePrototype {
        const cloned = Object.create(UserProfile.prototype) as UserProfile;
        cloned.username = this.username
        cloned.department = this.department
        cloned.permissions = {...this.permissions}
        return cloned
    }

}
