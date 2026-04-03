import db from "../configuration/db";

export const createProfile = async (data: any) => {

  const query = `
  INSERT INTO profile
  (first_name, last_name, mobile, pincode, address, city, state, profile_image)
  VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
  RETURNING *
  `;

  const values = [
    data.firstName,
    data.lastName,
    data.mobile,
    data.pincode,
    data.address,
    data.city,
    data.state,
    data.profileImage
  ];

  const result = await db.query(query, values);

  return result.rows;
};



export const getProfile = async (id: number) => {

  const result = await db.query(
    "SELECT * FROM profile WHERE id=$1",
    [id]
  );

  return result.rows;
};



export const updateProfile = async (id: number, data: any) => {

  const query = `
  UPDATE profile
  SET first_name=$1,
      last_name=$2,
      mobile=$3,
      pincode=$4,
      address=$5,
      city=$6,
      state=$7,
      profile_image=$8
  WHERE id=$9
  RETURNING *
  `;

  const values = [
    data.firstName,
    data.lastName,
    data.mobile,
    data.pincode,
    data.address,
    data.city,
    data.state,
    data.profileImage,
    id
  ];

  const result = await db.query(query, values);

  return result.rows;
};

    
