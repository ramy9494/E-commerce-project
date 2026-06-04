import supabase, { supabaseURL } from "./supabase";

export async function login({ email, password }) {
    
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    })
    
    if (error) throw new Error(error.message);
    console.log(data);
    return data;
}

export async function getCurrentUser() {
    const { data: session } = await supabase.auth.getSession();
    if (!session) return null;

    const { data,error } = await supabase.auth.getUser();
    // console.log(data);   
    if (error) throw new Error(error.message);
    return data?.user;
}

export async function logout() {
    const { error } = await supabase.auth.signOut();
}

export async function Signup({ userName, email, password, phone }) {
    const { data, error } = await supabase.auth.signUp({
        email, password,
        options: {
            data: {
                userName, phone
            }
        }
    })
    if (error) throw new Error(error.message);
    return data;
}

export async function updateUser({ fullName, avatar, password }) {
    let updateData
    if (fullName) updateData = { data: { fullName } };
    if (password) updateData = { password };
    const { data, error } = await supabase.auth.updateUser(updateData)
    if (error) throw new Error(error.message);
    if (!avatar) return data;
    
    const fileName = `avatar-${data.user.id}-${Math.random()}`
    const { error: storageError } = await supabase.storage.from("avatars").upload(fileName, avatar);
    if (storageError) throw new Error(storageError.message)
    
    const { data:updatedUser, error:avatarError } = await supabase.auth.updateUser({
        data: { avatar: `${supabaseURL}/storage/v1/object/public/avatars//${fileName}`}}
    )
    if (avatarError) throw new Error(avatarError.message)
    return updatedUser;
}